<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { copy, type Locale } from '../lib/copy';
import { createXray, type Xray, type XrayState } from '../lib/xray';
import { ANCHORS, BANDS, HEIGHT, smooth, TILT, TOP, type Group } from '../lib/xray-model';

const props = defineProps<{ locale: Locale }>();
const t = copy[props.locale].xray;

type Stage = 'hover' | 'focus' | 'active' | 'busy' | 'done';
const PARTS: { group: Group; stage: Stage; code: string }[] = [
  { group: 'cap', stage: 'hover', code: ':hover' },
  { group: 'ring', stage: 'focus', code: ':focus-visible' },
  { group: 'spring', stage: 'active', code: ':active' },
  { group: 'contact', stage: 'busy', code: 'aria-busy' },
  { group: 'wire', stage: 'done', code: 'role="status"' },
];
const LEAVE_MS = 160;
const EDGE_PX = 6;
const DOWN_MS = 160;

const canvas = ref<HTMLCanvasElement>();
const stageBox = ref<HTMLElement>();
const ready = ref(false);
const still = ref(false);
const unit = ref(0);
const shown = ref(0);
const labels = ref<{ group: Group; stage: Stage; code: string; x: number; y: number }[]>([]);

const pointed = ref<Stage | null>(null);
const tabbed = ref<Stage | null>(null);
const lit = computed(() => PARTS.find(({ stage }) => stage === (pointed.value ?? tabbed.value)));

const state: XrayState = { press: 0, reveal: 0, yaw: 0, tilt: TILT, glow: { cap: 0, ring: 0, spring: 0, contact: 0, wire: 0 } };
const goal = { press: 0, yaw: 0, tilt: TILT };
let speed = 0;
let xray: Xray | null = null;
let frame = 0;
let last = 0;
let opening = 0;
let calm = false;
let inView = true;
let centre = 0;
let measured = '';
let pressed = 0;
let lifting: ReturnType<typeof setTimeout>;

const near = (a: number, b: number, by = 0.0004) => Math.abs(a - b) < by;

function wake() {
  if (frame || !xray) return;
  last = 0;
  frame = requestAnimationFrame(tick);
}

function tick(now: number) {
  // The first frame after a pause has no previous one to measure from.
  const dt = last ? Math.min(Math.max(now - last, 0) / 1000, 0.05) : 1 / 60;
  last = now;
  const ease = (from: number, to: number, rate: number) => (calm || near(from, to) ? to : from + (to - from) * (1 - Math.exp(-dt * rate)));

  if (calm) {
    state.press = goal.press;
  } else {
    for (let left = dt; left > 0; left -= 1 / 240) {
      const step = Math.min(left, 1 / 240);
      speed += ((goal.press - state.press) * 700 - speed * 38) * step;
      state.press += speed * step;
    }
    if (near(state.press, goal.press) && Math.abs(speed) < 0.01) {
      state.press = goal.press;
      speed = 0;
    }
  }
  state.yaw = ease(state.yaw, goal.yaw, 6);
  state.tilt = ease(state.tilt, goal.tilt, 6);
  for (const { group } of PARTS) state.glow[group] = ease(state.glow[group], lit.value?.group === group ? 1 : 0, 13);
  if (opening) state.reveal = Math.min(1, Math.max(0, now - opening) / 1900);
  if (state.reveal === 1) opening = 0;
  // The labels fade in just behind the drawing.
  shown.value = smooth(0.3, 0.9, state.reveal);

  xray!.draw(state);
  const settled = !opening && state.press === goal.press && state.yaw === goal.yaw && state.tilt === goal.tilt && PARTS.every(({ group }) => state.glow[group] === (lit.value?.group === group ? 1 : 0));
  frame = settled ? 0 : requestAnimationFrame(tick);
}

function measure() {
  if (!xray || !canvas.value || !stageBox.value) return;
  const cloth = canvas.value.parentElement!.getBoundingClientRect();
  const box = stageBox.value.getBoundingClientRect();
  const size = Math.min(box.height / HEIGHT, box.width / 4.75);
  const x = box.left - cloth.left + box.width / 2;
  const y = box.top - cloth.top + size * TOP;
  unit.value = size;
  centre = y;
  const now = JSON.stringify([cloth.width, cloth.height, x, y, size]);
  if (now === measured) return;
  measured = now;
  xray.resize(cloth.width, cloth.height, { x, y, unit: size });
  xray.draw(state);

  const middle = box.width / 2;
  labels.value = PARTS.map(({ group, stage, code }) => {
    const [ax, ay] = ANCHORS[group];
    return { group, stage, code, x: middle + ax * size, y: size * (TOP - ay * Math.cos(TILT)) };
  });
}

function lean(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || calm || !inView) return;
  goal.yaw = (event.clientX / innerWidth - 0.6) * 0.3;
  goal.tilt = TILT + (event.clientY / innerHeight - 0.4) * 0.07;
  wake();
}

let leaving: ReturnType<typeof setTimeout>;
function point(stage: Stage) {
  clearTimeout(leaving);
  pointed.value = stage;
}
/** A finger always leaves when it lifts, so what it touched stays lit. */
function unpoint(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return;
  clearTimeout(leaving);
  leaving = setTimeout(() => (pointed.value = null), LEAVE_MS);
}

/** One target split by height, so the hover never falls into a gap. */
function trace(event: MouseEvent) {
  const y = event.clientY - canvas.value!.getBoundingClientRect().top;
  const at = (height: number) => centre - height * Math.cos(TILT) * unit.value;
  const index = BANDS.findIndex(([, floor]) => y < at(floor));
  const now = PARTS.findIndex(({ stage }) => stage === pointed.value);
  if (now >= 0 && Math.abs(index - now) === 1) {
    const edge = at(BANDS[Math.min(index, now)]![1]);
    if (Math.abs(y - edge) < EDGE_PX) return clearTimeout(leaving);
  }
  point(PARTS[index]!.stage);
}

function hold(event?: PointerEvent) {
  if (event?.button) return;
  clearTimeout(lifting);
  pressed = performance.now();
  goal.press = 1;
  wake();
}
/** A quick click still goes all the way down. */
function release() {
  if (!goal.press) return;
  clearTimeout(lifting);
  lifting = setTimeout(lift, DOWN_MS - (performance.now() - pressed));
}
function lift() {
  clearTimeout(lifting);
  goal.press = 0;
  wake();
}
function click(event: MouseEvent) {
  if (event.detail) return trace(event);
  // The keyboard has no pointer to choose with, so each press moves on to the next part.
  const now = PARTS.findIndex(({ stage }) => stage === tabbed.value);
  pointed.value = null;
  tabbed.value = PARTS[(now + 1) % PARTS.length]!.stage;
  hold();
  release();
}
function focus(event: FocusEvent) {
  if ((event.currentTarget as HTMLElement).matches(':focus-visible')) tabbed.value = 'focus';
}
function blur() {
  tabbed.value = null;
}

watch(lit, wake);

let resizing: ResizeObserver | undefined;
let sight: IntersectionObserver | undefined;
onMounted(() => {
  const style = getComputedStyle(canvas.value!);
  const colour = (name: string) => style.getPropertyValue(name).trim();
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = () => {
    try {
      xray = createXray(canvas.value!, { cloth: colour('--cloth'), light: colour('--light'), accent: colour('--signal') });
    } catch {
      xray = null;
    }
    still.value = !xray;
    ready.value = !!xray;
    measured = '';
    measure();
  };
  if (calm) state.reveal = 1;
  else opening = performance.now() + 100;
  start();
  canvas.value!.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    xray = null;
    ready.value = false;
    still.value = true;
  });
  canvas.value!.addEventListener('webglcontextrestored', () => {
    start();
    wake();
  });
  resizing = new ResizeObserver(measure);
  resizing.observe(canvas.value!.parentElement!);
  document.fonts.ready.then(measure);
  sight = new IntersectionObserver(([entry]) => (inView = entry!.isIntersecting));
  sight.observe(canvas.value!);
  addEventListener('pointermove', lean, { passive: true });
  addEventListener('pointerup', release);
  addEventListener('pointercancel', lift);
  addEventListener('contextmenu', lift);
  wake();
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  clearTimeout(lifting);
  clearTimeout(leaving);
  resizing?.disconnect();
  sight?.disconnect();
  removeEventListener('pointermove', lean);
  removeEventListener('pointerup', release);
  removeEventListener('pointercancel', lift);
  removeEventListener('contextmenu', lift);
  xray?.dispose();
});
</script>

<template>
  <div class="cloth" :data-ready="ready || undefined">
    <canvas ref="canvas" aria-hidden="true"></canvas>
  </div>

  <div ref="stageBox" class="stage" :data-still="still || undefined" :style="{ '--unit': `${unit}px`, '--shown': shown }">
    <button
      v-if="ready"
      type="button"
      class="piece"
      :aria-label="t.label"
      @pointermove="$event.pointerType === 'mouse' && trace($event)"
      @pointerleave="unpoint"
      @pointerdown="hold"
      @click="click"
      @keydown.enter="$event.repeat && $event.preventDefault()"
      @focus="focus"
      @blur="blur"
    ></button>
    <ul class="labels" aria-hidden="true">
      <li
        v-for="{ group, stage, code, x, y } in labels"
        :key="group"
        :data-group="group"
        :data-lit="lit?.group === group || undefined"
        :style="{ left: `${Math.round(x)}px`, top: `${Math.round(y)}px` }"
        @pointerenter="$event.pointerType === 'mouse' && point(stage)"
        @pointerleave="unpoint"
        @pointerdown="hold"
        @click="point(stage)"
      ><code>{{ code }}</code></li>
    </ul>
    <p v-if="ready" class="caption" role="status"><template v-if="lit"><code>{{ lit.code }}</code> {{ t[lit.stage] }}</template></p>
  </div>
</template>
