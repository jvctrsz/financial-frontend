import { type ComponentType, type SVGProps } from "react";

type SidebarIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavLeaf {
  label: string;
  icon: SidebarIcon;
  path: string;
  children?: never;
}

interface NavGroup {
  label: string;
  icon: SidebarIcon;
  children: NavLeaf[];
  path?: never;
}

export type NavItem = NavLeaf | NavGroup;
