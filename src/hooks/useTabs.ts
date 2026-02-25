import { useState, useCallback } from 'react';
import type { UseTabsOptions } from '../types';

export const useTabs = (options: UseTabsOptions = {}) => {
  const { defaultIndex = 0, onChange } = options;
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);

  const handleChange = useCallback(
    (index: number) => {
      setSelectedIndex(index);
      onChange?.(index);
    },
    [onChange]
  );

  return {
    selectedIndex,
    setSelectedIndex: handleChange,
  };
};