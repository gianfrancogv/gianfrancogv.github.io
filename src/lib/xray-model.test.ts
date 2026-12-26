import { describe, expect, it } from 'vitest';
import { ANCHORS, BANDS, buildButton, GROUPS, STRIDE } from './xray-model';

describe('X-ray button', () => {
  it('splits the button into bands from top to bottom, with none left out', () => {
    const limits = BANDS.map(([, limit]) => limit);
    expect(limits).toEqual([...limits].sort((a, b) => b - a));
    expect(BANDS.map(([group]) => group)).toEqual([...GROUPS]);
  });

  it('points each label at the band it names', () => {
    for (const [group, [, y]] of Object.entries(ANCHORS)) {
      expect(BANDS.find(([, limit]) => y > limit)?.[0]).toBe(group);
    }
  });

  it('builds whole triangles with no broken numbers', () => {
    const mesh = buildButton();
    expect(mesh.length % (STRIDE * 3)).toBe(0);
    expect(mesh.every(Number.isFinite)).toBe(true);
  });
});
