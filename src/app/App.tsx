import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Weather } from './components/Weather';
import { Base64Converter } from './components/Base64Converter';
import { DataURIConverter } from './components/DataURIConverter';
import { UnitConverter } from './components/UnitConverter';
import { Menu } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('weather');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'weather':
        return <Weather />;
      case 'base64':
        return <Base64Converter />;
      case 'datauri':
        return <DataURIConverter />;
      case 'converter':
        return <UnitConverter />;
      default:
        return <Weather />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center gap-4 sticky top-0 z-30">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
          <h1 className="font-bold text-lg text-gray-800">DevTools</h1>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto py-8 px-4 md:px-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
