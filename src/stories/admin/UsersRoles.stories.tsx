import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import UsersRoles from '../../components/users-roles/UsersRolesMock.jsx';
import { device } from '../blog-v2/viewports';

// Admin > Users & Roles (Brian, Dec 31 2026: ship it — real, not a
// design preview). Single Master–Detail layout, full width every
// pixel, no right rail, no layout switcher. The right rail (Quick
// Stats / Pending Changes / Recent Audit) lives ONLY on the
// Dashboard / Admin Portal home; every other Admin view, this one
// included, is full-width with no rail. Left nav stays, expanded by
// default. Roles: Owner / Admin / Support / Moderator / Auditor.
// Confirm + required reason, last-Owner guardrail, permissions
// matrix, audit log, empty/loading/error states.
const meta = {
  title: 'Admin/Users & Roles',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Role-based access management. Master–Detail, full width, no right rail. Toggle roles, save with a required reason and confirm step. The only Owner cannot be demoted.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const shell = (props: React.ComponentProps<typeof UsersRoles>) => (
  <div style={{ width: '100%', maxWidth: 'none', margin: 0, padding: 24, boxSizing: 'border-box' }}>
    <h1 style={{ fontFamily: 'Georgia, serif', margin: '0 0 6px' }}>Users &amp; Roles</h1>
    <p style={{ margin: '0 0 18px' }}>
      Manage who can sign in to Admin and what they can do.
    </p>
    <UsersRoles {...props} />
  </div>
);
const dark = (value: string) => ({
  parameters: device(value).parameters,
  globals: { ...device(value).globals, theme: 'dark' },
});

export const MasterDetail: Story = {
  name: 'Master–Detail', ...device('desktop1440'),
  render: () => shell({}),
};
export const IPad: Story = {
  name: 'Master–Detail iPad', ...device('ipad1180'),
  render: () => shell({}),
};
export const Phone: Story = {
  name: 'Master–Detail Phone', ...device('phone390'),
  render: () => shell({}),
};
export const DesktopDark: Story = {
  name: 'Master–Detail Desktop Dark', ...dark('desktop1440'),
  render: () => shell({}),
};
export const PhoneDark: Story = {
  name: 'Master–Detail Phone Dark', ...dark('phone390'),
  render: () => shell({}),
};
export const PermissionsMatrix: Story = {
  name: 'Permissions Matrix', ...device('desktop1440'),
  render: () => shell({ initialTab: 'permissions' }),
};
export const AuditLog: Story = {
  name: 'Audit Log', ...device('desktop1440'),
  render: () => shell({ initialTab: 'audit' }),
};
export const LastOwnerGuardrail: Story = {
  name: 'Last Owner Guardrail', ...device('desktop1440'),
  render: () => shell({ initialSelected: 'u1' }),
};
export const Empty: Story = { ...device('desktop1440'), render: () => shell({ initialState: 'empty' }) };
export const Loading: Story = { ...device('desktop1440'), render: () => shell({ initialState: 'loading' }) };
export const ErrorWithRetry: Story = {
  name: 'Error With Retry', ...device('desktop1440'),
  render: () => shell({ initialState: 'error' }),
};
