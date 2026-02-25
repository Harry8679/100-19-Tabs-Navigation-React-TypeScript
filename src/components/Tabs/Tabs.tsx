import { useState, useMemo } from 'react';
import { TabsContext } from './TabsContext';
import type { TabsProps } from '../../types';

export const Tabs = ({
  children,
  defaultIndex = 0,
  index,
  onChange,
  orientation = 'horizontal',
  variant = 'default',
  className = '',
}: TabsProps) => {
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);
  const isControlled = index !== undefined;
  const activeIndex = isControlled ? index : selectedIndex;

  const handleChange = (newIndex: number) => {
    if (!isControlled) {
      setSelectedIndex(newIndex);
    }
    onChange?.(newIndex);
  };

  const contextValue = useMemo(
    () => ({
      selectedIndex: activeIndex,
      setSelectedIndex: handleChange,
      orientation,
      variant,
      isControlled,
    }),
    [activeIndex, orientation, variant, isControlled]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={`${orientation === 'vertical' ? 'flex gap-6' : ''} ${className}`}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};