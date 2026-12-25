import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { AdminSettings } from '../../components/admin-settings';
import { device } from '../blog-v2/viewports';

// Admin > Settings (Brian, Dec 24 2026). One settings file per site part
// (settings/post.jsonc, ...) plus a schema.json per file carrying the
// metadata the editor renders from: groups, labels, help, widget, secret
// and Brian-only flags. Files and the database stay in sync; drift is
// badged on the list and named in the editor. Secret fields are name-only
// and masked. One file at a time — assume a short attention span.
const meta = {
  title: 'Admin/Settings',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Brian-only Admin Settings. File list with sync/drift badges; schema-driven editor (number, toggle, select, masked secret) grouped by schema metadata; save to database with a reason for the audit log; export/import the .jsonc file. The live Admin view renders whatever schema the settings API returns — no per-file forms.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const FileList: Story = {
  ...device('desktop1440'),
  render: () => <AdminSettings startFile="list" />,
};
export const FileListIPad: Story = {
  name: 'File List iPad', ...device('ipad1180'),
  render: () => <AdminSettings startFile="list" />,
};
export const FileListPhone: Story = {
  name: 'File List Phone', ...device('phone390'),
  render: () => <AdminSettings startFile="list" />,
};
export const Editor: Story = {
  name: 'Editor — Blog Posts', ...device('desktop1440'),
  render: () => <AdminSettings startFile="post" />,
};
export const EditorIPad: Story = {
  name: 'Editor iPad', ...device('ipad1180'),
  render: () => <AdminSettings startFile="post" />,
};
export const EditorPhone: Story = {
  name: 'Editor Phone', ...device('phone390'),
  render: () => <AdminSettings startFile="post" />,
};
export const Drift: Story = {
  name: 'Editor — Drift Warning', ...device('desktop1440'),
  render: () => <AdminSettings startFile="pricing" />,
};
export const EditorDark: Story = {
  name: 'Editor Dark', ...device('desktop1440'),
  render: () => <AdminSettings startFile="post" dark />,
};
export const FileListDarkPhone: Story = {
  name: 'File List Dark Phone', ...device('phone390'),
  render: () => <AdminSettings startFile="list" dark />,
};
