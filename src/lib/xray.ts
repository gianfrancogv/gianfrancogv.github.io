import { buildButton, GROUPS, STRIDE, TRAVEL, type Group } from './xray-model';

export interface XrayState {
  press: number;
  /** How developed the plate is, from 0 to 1. */
  reveal: number;
  yaw: number;
  tilt: number;
  glow: Record<Group, number>;
}

const MAX_PIXELS = 6e6;

export interface XrayBox { x: number; y: number; unit: number }

// Every surface adds its depth and every back face takes it away, so what is left in each
// pixel is the real thickness of material the ray went through.
const SOLID_VERTEX = `#version 300 es
in vec3 at; in float density; in float moves; in float group;
uniform vec2 turn; uniform float press; uniform vec4 view; uniform float glow[5];
out float depth; out float mass; out float lit;
void main() {
  vec3 p = at; p.y -= moves * press;
  float c = cos(turn.x), s = sin(turn.x);
  p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  c = cos(turn.y); s = sin(turn.y);
  p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  gl_Position = vec4(p.xy * view.zw + view.xy, 0., 1.);
  depth = p.z; mass = density;
  lit = group < 0. ? 0. : glow[int(group + .5)];
}`;
const SOLID_FRAGMENT = `#version 300 es
precision highp float;
in float depth; in float mass; in float lit; out vec4 colour;
void main() {
  float t = (gl_FrontFacing ? depth : -depth) * mass;
  colour = vec4(t, t * lit, 0., 1.);
}`;

const PLATE_VERTEX = `#version 300 es
in vec2 at; void main() { gl_Position = vec4(at, 0., 1.); }`;
const PLATE_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D rays; uniform vec2 size; uniform float ratio; uniform float reveal;
uniform vec3 cloth; uniform vec3 light; uniform vec3 accent;
out vec4 colour;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 uv = gl_FragCoord.xy / size;
  vec2 raw = texture(rays, uv).rg;
  float mass = max(raw.r, 0.);
  float tint = mass > .002 ? clamp(raw.g / mass, 0., 1.) : 0.;
  // Dense parts appear first, as in a darkroom print.
  vec2 patch_ = px / ratio / 210.;
  vec2 at = floor(patch_), in_ = smoothstep(0., 1., fract(patch_));
  float cloud = mix(mix(hash(at), hash(at + vec2(1., 0.)), in_.x), mix(hash(at + vec2(0., 1.)), hash(at + 1.), in_.x), in_.y);
  float shown = smoothstep(0., 1., clamp(reveal * 1.7 - cloud * .7, 0., 1.));
  float bright = pow(1. - exp(-mass * 1.15 * shown), .8) * shown;

  // Twill: each thread passes over two and under one, one step further along per row.
  float thread = max(2., floor(ratio * 1.5 + .5));
  vec2 cell = floor(px / thread);
  float over = mod(cell.x + cell.y, 3.) < 1.5 ? 1. : 0.;
  float yarn = over > .5 ? hash(vec2(cell.x, floor(cell.y / 40.))) : hash(vec2(floor(cell.x / 40.), cell.y + 7.));
  float weave = (over > .5 ? 1.06 : .86) + (yarn - .5) * .16 + (hash(cell) - .5) * .07;

  vec3 base = cloth * weave;
  vec3 ink = mix(light, accent, tint * .92) * mix(1., weave, .42);
  vec3 c = mix(base, ink, bright * .93);

  colour = vec4(c, 1.);
}`;

function program(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const made = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) ?? 'shader');
  return made;
}

export interface Xray {
  draw(state: XrayState): void;
  resize(width: number, height: number, box: XrayBox): void;
  dispose(): void;
}

export function createXray(canvas: HTMLCanvasElement, colours: { cloth: string; light: string; accent: string }): Xray | null {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
  const full = gl.getExtension('EXT_float_blend');

  const solid = program(gl, SOLID_VERTEX, SOLID_FRAGMENT);
  const plate = program(gl, PLATE_VERTEX, PLATE_FRAGMENT);
  const u = (from: WebGLProgram, name: string) => gl.getUniformLocation(from, name);

  const model = buildButton();
  const button = gl.createVertexArray();
  gl.bindVertexArray(button);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, model, gl.STATIC_DRAW);
  let offset = 0;
  for (const [name, count] of [['at', 3], ['density', 1], ['moves', 1], ['group', 1]] as const) {
    const slot = gl.getAttribLocation(solid, name);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, count, gl.FLOAT, false, STRIDE * 4, offset * 4);
    offset += count;
  }
  const sheet = gl.createVertexArray();
  gl.bindVertexArray(sheet);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(plate, 'at'));
  gl.vertexAttribPointer(gl.getAttribLocation(plate, 'at'), 2, gl.FLOAT, false, 0, 0);

  const rays = gl.createTexture();
  const buffer = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, rays);
  const smooth = full && !gl.getExtension('OES_texture_float_linear') ? gl.NEAREST : gl.LINEAR;
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, smooth);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, smooth);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);

  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
  gl.useProgram(plate);
  gl.uniform3fv(u(plate, 'cloth'), rgb(colours.cloth));
  gl.uniform3fv(u(plate, 'light'), rgb(colours.light));
  gl.uniform3fv(u(plate, 'accent'), rgb(colours.accent));

  let css = { width: 1, height: 1 };
  let box: XrayBox = { x: 0, y: 0, unit: 100 };
  let ratio = 1;
  let fine = { width: 1, height: 1 };

  return {
    resize(width, height, next) {
      css = { width, height };
      box = next;
      ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const scale = Math.min(Math.max(2, ratio), Math.sqrt(MAX_PIXELS / (width * height)));
      fine = { width: Math.round(width * scale), height: Math.round(height * scale) };
      gl.bindTexture(gl.TEXTURE_2D, rays);
      gl.texImage2D(gl.TEXTURE_2D, 0, full ? gl.RG32F : gl.RG16F, fine.width, fine.height, 0, gl.RG, gl.FLOAT, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, rays, 0);
    },
    draw(state) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.viewport(0, 0, fine.width, fine.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(solid);
      gl.uniform2f(u(solid, 'turn'), state.yaw, state.tilt);
      gl.uniform1f(u(solid, 'press'), state.press * TRAVEL);
      gl.uniform1fv(u(solid, 'glow'), GROUPS.map((group) => state.glow[group]));
      gl.uniform4f(u(solid, 'view'), (box.x / css.width) * 2 - 1, 1 - (box.y / css.height) * 2, (2 * box.unit) / css.width, (2 * box.unit) / css.height);
      gl.bindVertexArray(button);
      gl.drawArrays(gl.TRIANGLES, 0, model.length / STRIDE);
      gl.disable(gl.BLEND);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(plate);
      gl.uniform2f(u(plate, 'size'), canvas.width, canvas.height);
      gl.uniform1f(u(plate, 'ratio'), ratio);
      gl.uniform1f(u(plate, 'reveal'), state.reveal);
      gl.bindVertexArray(sheet);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
