import React, { useState } from "react";

const Tabs = ({ tabs, defaultTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className="w-full">
      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(index)}
            className={`flex items-center gap-2 px-6 py-3 font-semibold text-sm transition-all relative ${
              activeTab === index
                ? "text-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === index
                    ? "bg-indigo-100 text-indigo-600"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {tab.count}
              </span>
            )}
            {activeTab === index && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></span>
            )}
          </button>
        ))}
      </div>
      <div className="animate-fade-in">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
