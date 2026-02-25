import { Children, cloneElement, isValidElement } from 'react';
import { useTabsContext } from './TabsContext';
import type { TabListProps, TabProps } from '../../types';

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
        if (!isValidElement<TabProps>(child)) return null;
        
        // Clone the child and inject the index prop
        return cloneElement(child, { index } as Partial<TabProps & { index: number }>);
      })}
    </div>
  );
};