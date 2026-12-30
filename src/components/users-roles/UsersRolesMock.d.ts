import type { ReactElement } from 'react';

export interface UsersRolesMockProps {
  initialOption?: number;
  initialTab?: 'people' | 'permissions' | 'audit';
  initialState?: 'normal' | 'empty' | 'loading' | 'error';
  initialSelected?: string;
}
declare const UsersRolesMock: (props: UsersRolesMockProps) => ReactElement;
export default UsersRolesMock;
