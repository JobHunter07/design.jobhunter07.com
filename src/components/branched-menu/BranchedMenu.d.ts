import type { ReactElement } from 'react';

export interface BranchedMenuChild {
  value: string;
  label: string;
  icon?: ReactElement | string;
  badge?: string;
}
export interface BranchedMenuSection {
  label: string;
  value?: string;
  children?: BranchedMenuChild[];
}
export interface BranchedMenuProps {
  items?: BranchedMenuSection[];
  defaultOpen?: number | number[];
  defaultActive?: string;
  active?: string;
  onSelect?: (value: string, item: BranchedMenuChild | BranchedMenuSection) => void;
  onToggle?: (index: number, isOpen: boolean) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
  className?: string;
  ariaLabel?: string;
}
declare const BranchedMenu: (props: BranchedMenuProps) => ReactElement;
export default BranchedMenu;
