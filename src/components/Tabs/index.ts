import { Tabs as TabsRoot } from './Tabs';
import { TabList } from './TabList';
import { Tab } from './Tab';
import { TabPanels } from './TabPanels';
import { TabPanel } from './TabPanel';

// Créer un objet composite
const TabsComponent = TabsRoot as typeof TabsRoot & {
  List: typeof TabList;
  Tab: typeof Tab;
  Panels: typeof TabPanels;
  Panel: typeof TabPanel;
};

TabsComponent.List = TabList;
TabsComponent.Tab = Tab;
TabsComponent.Panels = TabPanels;
TabsComponent.Panel = TabPanel;

export const Tabs = TabsComponent;