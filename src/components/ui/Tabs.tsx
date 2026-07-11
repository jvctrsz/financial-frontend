import {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface TabsItem {
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  items: TabsItem[];
}

export const Tabs = ({ items }: TabsProps) => {
  return (
    <TabGroup>
      <TabList className="flex gap-1 border-b border-app-border">
        {items.map((item) => (
          <Tab
            key={item.label}
            className={({ selected }) =>
              cn(
                "border-b-2 border-transparent px-4 py-3 text-sm font-semibold text-app-text-secondary outline-none transition-colors hover:text-app-text focus:bg-primary-soft",
                selected && "border-primary text-primary",
              )
            }
          >
            {item.label}
          </Tab>
        ))}
      </TabList>

      <TabPanels className="mt-6">
        {items.map((item) => (
          <TabPanel key={item.label} className="outline-none">
            {item.content}
          </TabPanel>
        ))}
      </TabPanels>
    </TabGroup>
  );
};
