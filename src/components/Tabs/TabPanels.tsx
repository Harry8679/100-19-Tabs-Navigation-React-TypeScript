import { Children } from 'react';
import { TabPanel } from './TabPanel';
import type { TabPanelsProps } from '../../types';

export const TabPanels = ({ children, className = '' }: TabPanelsProps) => {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        if (!child) return null;
        
        // Clone the child and inject the index prop
        return <TabPanel {...(child as any).props} index={index} />;
      })}
    </div>
  );
};