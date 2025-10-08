"use client";
import React from 'react';

interface FlightTabsProps {
  activeTab: string;
  tabs: string[];
  onTabChange: (tab: string) => void;
}

export const FlightTabs: React.FC<FlightTabsProps> = ({
  activeTab,
  tabs,
  onTabChange
}) => {
  return (
    <nav className="px-8 py-0 bg-white border-b border-solid border-b-zinc-200">
      <div className="flex gap-8">
        {tabs?.map((tab) => (
          <button
            className="px-0 py-4 text-sm font-semibold bg-transparent cursor-pointer border-[none]"
            key={tab}
            onClick={() => onTabChange(tab)}
            style={{
              borderBottom:
                activeTab === tab
                  ? "2px solid #0969da"
                  : "2px solid transparent",
              color: activeTab === tab ? "#0969da" : "#656d76",
            }}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
};
