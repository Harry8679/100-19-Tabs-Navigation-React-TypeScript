import { Children } from 'react';
import { useTabsContext } from './TabsContext';
import { Tab } from './Tab';
import type { TabListProps } from '../../types';

export const TabList = ({ children, className = '' }: TabListProps) => {
  const { orientation, variant } = useTabsContext();

  const getContainerClasses = () => {
    const base = 'flex gap-2';
    
    if (orientation === 'vertical') {
      return `${base} flex-col`;
    }

    if (variant === 'underline') {
      return `${base} border-b border-gray-200 dark:border-gray-700`;
    }

    return base;
  };

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      className={`${getContainerClasses()} ${className}`}
    >
      {Children.map(children, (child, index) => {
        if (!child) return null;
        
        // Clone the child and inject the index prop
        return <Tab {...(child as any).props} index={index} />;
      })}
    </div>
  );
};