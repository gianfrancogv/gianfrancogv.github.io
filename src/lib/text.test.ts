import { expect, it } from 'vitest';
import { bind } from './text';

it('joins names, compounds and counted things, and changes nothing else', () => {
  expect(bind('Migrated from Vue 2 to Vue 3')).toBe('Migrated from Vue\u00a02 to Vue\u00a03');
  expect(bind('used by 1,000+ companies on Google Play')).toBe('used by 1,000+\u00a0companies on Google\u00a0Play');
  expect(bind('front-end, 2018-2019')).toBe('front-\u2060end, 2018-2019');
});
