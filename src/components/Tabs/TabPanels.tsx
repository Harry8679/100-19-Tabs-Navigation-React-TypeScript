import { Children, cloneElement, isValidElement } from 'react';
import type { TabPanelsProps, TabPanelProps } from '../../types';

export const TabPanels = ({ children, className = '' }: TabPanelsProps) => {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement<TabPanelProps>(child)) return null;
        
        // Clone the child and inject the index prop
        return cloneElement(child, { index } as Partial<TabPanelProps & { index: number }>);
      })}
    </div>
  );
};