import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import UsersRolesMock from '../../components/users-roles/UsersRolesMock.jsx';
import { device } from '../blog-v2/viewports';

// Admin > Users & Roles (Brian, Dec 30 2026). RBAC design mock: six
// layout options from plans role-based-access-management/options.md,
// switchable in every story, sample people only, changes stay local.
// Roles align to the spec: Owner / Admin / Support / Moderator /
// Auditor. Confirm + required reason, last-Owner guardrail,
// permissions matrix, audit log, empty/loading/error demo states.
const meta = {
  title: 'Admin/Users & Roles',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Role-based access management mock. Pick a layout option, toggle roles, save with a required reason and confirm step. The only Owner cannot be demoted. Sample people only — nothing is saved.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const shell = (props: React.ComponentProps<typeof UsersRolesMock>) => (
  <div style={{ maxWidth: 1280, margin: '0 auto' }}>
    <h1 style={{ fontFamily: 'Georgia, serif', margin: '0 0 6px' }}>Users &amp; Roles</h1>
    <p style={{ margin: '0 0 18px' }}>
      Manage who can sign in to Admin and what they can do. Pick a layout option below; sample people only for now.
    </p>
    <UsersRolesMock {...props} />
  </div>
);
const dark = (value: string) => ({
  parameters: device(value).parameters,
  globals: { ...device(value).globals, theme: 'dark' },
});

export const Option1MasterDetail: Story = {
  name: 'Option 1 — Master–Detail', ...device('desktop1440'),
  render: () => shell({ initialOption: 0 }),
};
export const Option2StepFlow: Story = {
  name: 'Option 2 — Step Flow', ...device('desktop1440'),
  render: () => shell({ initialOption: 1 }),
};
export const Option3RoleBoard: Story = {
  name: 'Option 3 — Role Board', ...device('desktop1440'),
  render: () => shell({ initialOption: 2 }),
};
export const Option4TableSlideOver: Story = {
  name: 'Option 4 — Table + Slide-Over', ...device('desktop1440'),
  render: () => shell({ initialOption: 3 }),
};
export const Option5SummaryCards: Story = {
  name: 'Option 5 — Summary Cards', ...device('desktop1440'),
  render: () => shell({ initialOption: 4 }),
};
export const Option6GroupedRows: Story = {
  name: 'Option 6 — Grouped Rows', ...device('desktop1440'),
  render: () => shell({ initialOption: 5 }),
};
export const IPad: Story = {
  name: 'Option 1 — iPad', ...device('ipad1180'),
  render: () => shell({ initialOption: 0 }),
};
export const Phone: Story = {
  name: 'Option 1 — Phone', ...device('phone390'),
  render: () => shell({ initialOption: 0 }),
};
export const DesktopDark: Story = {
  name: 'Option 1 — Desktop Dark', ...dark('desktop1440'),
  render: () => shell({ initialOption: 0 }),
};
export const PhoneDark: Story = {
  name: 'Option 1 — Phone Dark', ...dark('phone390'),
  render: () => shell({ initialOption: 0 }),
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
