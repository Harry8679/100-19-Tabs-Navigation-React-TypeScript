import { useState, useEffect } from 'react';
import { useTabsContext } from './TabsContext';
import type { TabPanelProps } from '../../types';

export const TabPanel = ({
  children,
  lazy = false,
  className = '',
  index = 0, // Valeur par défaut
}: TabPanelProps) => {
  const { selectedIndex } = useTabsContext();
  const isSelected = selectedIndex === index;
  const [hasBeenSelected, setHasBeenSelected] = useState(!lazy || isSelected);

  useEffect(() => {
    if (isSelected && !hasBeenSelected) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasBeenSelected(true);
    }
  }, [isSelected, hasBeenSelected]);

  if (!hasBeenSelected) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      hidden={!isSelected}
      className={`${isSelected ? 'animate-fadeIn' : 'hidden'} ${className}`}
    >
      {children}
    </div>
  );
};