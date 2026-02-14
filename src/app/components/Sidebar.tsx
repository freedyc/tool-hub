import React from 'react';
import { Cloud, Binary, FileCode, Calculator, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

const TABS = [
  { id: 'weather', label: 'Weather', icon: Cloud },
  { id: 'base64', label: 'Base64 Tool', icon: Binary },
  { id: 'datauri', label: 'Data URI', icon: FileCode },
  { id: 'converter', label: 'Utilities', icon: Calculator },
];

export const Sidebar = ({ activeTab, onTabChange, isMobileOpen, setIsMobileOpen }: SidebarProps) => {
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              DevTools
            </h1>
            <button 
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <tab.icon size={20} className={isActive ? 'text-blue-600' : 'text-gray-400'} />
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-6 border-t border-gray-100">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
              <p className="text-sm opacity-90">Daily Tip</p>
              <p className="font-medium mt-1 text-sm">Use Data URIs for small icons to reduce HTTP requests.</p>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">v1.0.0 • Pure Frontend</p>
          </div>
        </div>
      </aside>
    </>
  );
};
