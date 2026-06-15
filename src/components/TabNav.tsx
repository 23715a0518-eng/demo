import type { FC } from 'react';

const tabs = ['Overview', 'Activities', 'P&L Statement', 'Reflection', 'Parent Review'] as const;

const TabNav: FC<{ active: string; onSelect: (tab: string) => void }> = ({ active, onSelect }) => {
  return (
    <nav className="tab-nav">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={tab === active ? 'tab-button active' : 'tab-button'}
          onClick={() => onSelect(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
};

export default TabNav;
