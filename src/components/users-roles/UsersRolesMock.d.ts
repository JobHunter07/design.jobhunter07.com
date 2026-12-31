import type { ReactElement } from 'react';

export interface UsersRolesProps {
  initialTab?: 'people' | 'permissions' | 'audit';
  initialState?: 'normal' | 'empty' | 'loading' | 'error';
  initialSelected?: string;
}
declare const UsersRoles: (props: UsersRolesProps) => ReactElement;
export default UsersRoles;
