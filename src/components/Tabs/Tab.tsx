import { useRef, useEffect } from 'react';
import { useTabsContext } from './TabsContext';
import type { TabProps } from '../../types';

interface TabInternalProps extends TabProps {
  index: number;
}

export const Tab = ({
  children,
  disabled = false,
  icon,
  badge,
  closable = false,
  onClose,
  className = '',
  index,
}: TabInternalProps) => {
  const { selectedIndex, setSelectedIndex, variant, orientation } = useTabsContext();
  const isSelected = selectedIndex === index;
  const tabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isSelected && tabRef.current) {
      tabRef.current.focus();
    }
  }, [isSelected]);

  const handleClick = () => {
    if (!disabled) {
      setSelectedIndex(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    const tabList = tabRef.current?.parentElement;
    const tabs = tabList ? Array.from(tabList.querySelectorAll('button:not(:disabled)')) : [];
    const currentIndex = tabs.indexOf(tabRef.current!);

    let nextIndex = currentIndex;

    if (orientation === 'horizontal') {
      if (e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      }
    } else {
      if (e.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (e.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      }
    }

    if (nextIndex !== currentIndex) {
      e.preventDefault();
      (tabs[nextIndex] as HTMLElement).click();
    }
  };

  const getVariantClasses = () => {
    const base = 'px-6 py-3 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2';

    if (variant === 'pills') {
      return `${base} rounded-lg ${
        isSelected
          ? 'bg-blue-500 text-white shadow-lg'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
      }`;
    }

    if (variant === 'underline') {
      return `${base} border-b-2 ${
        isSelected
          ? 'border-blue-500 text-blue-600 dark:text-blue-400'
          : 'border-transparent text-gray-700 dark:text-gray-300 hover:border-gray-300'
      }`;
    }

    // default
    return `${base} ${
      isSelected
        ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-md'
        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
    } rounded-t-lg`;
  };

  return (
    <button
      ref={tabRef}
      role="tab"
      aria-selected={isSelected}
      aria-controls={`tabpanel-${index}`}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={isSelected ? 0 : -1}
      className={`relative ${getVariantClasses()} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      <div className="flex items-center gap-2">
        {icon && <span className="text-lg">{icon}</span>}
        <span>{children}</span>
        {badge !== undefined && (
          <span className="px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
            {badge}
          </span>
        )}
        {closable && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            className="ml-2 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
            aria-label="Close tab"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </button>
  );
};