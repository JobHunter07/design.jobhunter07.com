import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { USERS, filterUsers, isLastOwner, validateChange } from './usersRolesMock.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const read = (p: string) => readFileSync(path.join(here, p), 'utf8');

// Brian, Dec 31 2026: Users & Roles real, not a design preview;
// Master–Detail only, full width every pixel, no right rail, no
// option switcher. Right rail ONLY on Dashboard/Admin Portal home.
describe('users & roles guardrails', () => {
  it('last Owner cannot be demoted', () => {
    const owner = USERS.find((u: { roles: string[] }) => u.roles.includes('owner'));
    expect(isLastOwner(USERS, owner)).toBe(true);
    expect(validateChange(USERS, owner, ['admin'], 'because')).toMatch(/only Owner/);
  });
  it('reason is required and no-change is refused', () => {
    const maya = USERS[1];
    expect(validateChange(USERS, maya, ['admin'], '')).toMatch(/reason is required/i);
    expect(validateChange(USERS, maya, maya.roles, 'x')).toMatch(/No changes/);
    expect(validateChange(USERS, maya, ['admin'], 'rota change')).toBe('');
  });
  it('filters by search and role', () => {
    expect(filterUsers(USERS, 'maya', 'all')).toHaveLength(1);
    expect(filterUsers(USERS, '', 'none').every((u: { roles: string[] }) => !u.roles.length)).toBe(true);
  });
});

describe('dec 31 layout rules', () => {
  const jsx = read('UsersRolesMock.jsx');
  const css = read('users-roles-mock.css');
  const story = read('../../stories/admin/UsersRoles.stories.tsx');
  const dashboard = read('../../stories/admin/Dashboard.stories.tsx');
  const guidelines = read('../../stories/AdminGuidelines.stories.tsx');

  it('no design-preview or sample wording, no option switcher', () => {
    for (const src of [jsx, story]) {
      expect(src).not.toMatch(/Design Preview|sample people|initialOption|urm-switcher|Option [1-6]/);
    }
    expect(read('usersRolesMock.js')).not.toMatch(/SAMPLE_|Example/);
  });
  it('full width every pixel, no max-width cap, no right rail', () => {
    expect(css).toMatch(/\.urm \{[^}]*width:100%; max-width:none/);
    expect(css).not.toMatch(/max-width:\s*(1280|760|520)px/);
    expect(story).not.toMatch(/maxWidth: 1280/);
    expect(story).toMatch(/width: '100%', maxWidth: 'none'/);
    expect(jsx).not.toMatch(/Quick Stats|Pending Changes|Recent Audit/);
  });
  it('right rail only on Dashboard, left nav expanded by default', () => {
    for (const label of ['Quick Stats', 'Pending Changes', 'Recent Audit']) {
      expect(dashboard).toContain(label);
      expect(guidelines).toContain(label);
    }
    expect(dashboard).toMatch(/aria-expanded="true"/);
    expect(guidelines).toMatch(/expanded by default/);
    expect(guidelines).toMatch(/full width, every pixel/);
  });
});
