import { useState, useEffect, useCallback } from 'react';
import type { UseURLSyncOptions } from '../types';

export const useURLSync = (options: UseURLSyncOptions = {}) => {
  const { param = 'tab', defaultTab = '0' } = options;

  const getTabFromURL = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get(param) || defaultTab;
  }, [param, defaultTab]);

  const [activeTab, setActiveTab] = useState(getTabFromURL);

  const updateURL = useCallback(
    (tab: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set(param, tab);
      window.history.pushState({}, '', url.toString());
      setActiveTab(tab);
    },
    [param]
  );

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getTabFromURL());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [getTabFromURL]);

  return {
    activeTab,
    setActiveTab: updateURL,
  };
};