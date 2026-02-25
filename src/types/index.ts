// Types pour les tabs

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsVariant = 'default' | 'pills' | 'underline';

export interface TabsProps {
  children: React.ReactNode;
  defaultIndex?: number;
  index?: number;
  onChange?: (index: number) => void;
  orientation?: TabsOrientation;
  variant?: TabsVariant;
  className?: string;
}

export interface TabListProps {
  children: React.ReactNode;
  className?: string;
}

export interface TabProps {
  children: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: string | number;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

export interface TabPanelsProps {
  children: React.ReactNode;
  className?: string;
}

// export interface TabPanelProps {
//   children: React.ReactNode;
//   lazy?: boolean;
//   className?: string;
// }
export interface TabPanelProps {
  children: React.ReactNode;
  lazy?: boolean;
  className?: string;
  index?: number; // Ajouter cette ligne - rendre index optionnel
}

export interface TabsContextValue {
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  orientation: TabsOrientation;
  variant: TabsVariant;
  isControlled: boolean;
}

export interface UseTabsOptions {
  defaultIndex?: number;
  onChange?: (index: number) => void;
}

export interface UseURLSyncOptions {
  param?: string;
  defaultTab?: string;
}