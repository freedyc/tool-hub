import React, { useState, useEffect } from 'react';
import { Palette, Ruler, ArrowRight, RefreshCw } from 'lucide-react';

export const UnitConverter = () => {
  const [activeTab, setActiveTab] = useState<'color' | 'unit'>('color');

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dev Utilities</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden min-h-[400px]">
        <div className="flex border-b border-gray-200">
           <button
             onClick={() => setActiveTab('color')}
             className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-colors ${
               activeTab === 'color' ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:bg-gray-50'
             }`}
           >
             <Palette size={18} /> Color Converter
           </button>
           <button
             onClick={() => setActiveTab('unit')}
             className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-colors ${
               activeTab === 'unit' ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:bg-gray-50'
             }`}
           >
             <Ruler size={18} /> PX / REM Converter
           </button>
        </div>

        <div className="p-8">
          {activeTab === 'color' ? <ColorConverter /> : <PxRemConverter />}
        </div>
      </div>
    </div>
  );
};

const ColorConverter = () => {
  const [hex, setHex] = useState('#3b82f6');
  const [rgb, setRgb] = useState('59, 130, 246');
  const [error, setError] = useState('');

  const hexToRgb = (h: string) => {
    let r = 0, g = 0, b = 0;
    // 3 digits
    if (h.length === 4) {
      r = parseInt(h[1] + h[1], 16);
      g = parseInt(h[2] + h[2], 16);
      b = parseInt(h[3] + h[3], 16);
    } 
    // 6 digits
    else if (h.length === 7) {
      r = parseInt(h.slice(1, 3), 16);
      g = parseInt(h.slice(3, 5), 16);
      b = parseInt(h.slice(5, 7), 16);
    }
    return `${r}, ${g}, ${b}`;
  };

  const rgbToHex = (r: string, g: string, b: string) => {
    const toHex = (n: number) => {
      const hex = n.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(Number(r))}${toHex(Number(g))}${toHex(Number(b))}`;
  };

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setHex(val);
    if (/^#?([0-9A-F]{3}){1,2}$/i.test(val)) {
      setError('');
      const cleanHex = val.startsWith('#') ? val : '#' + val;
      setRgb(hexToRgb(cleanHex));
    } else {
      // Don't show error immediately while typing unless it's obviously too long or invalid char
    }
  };

  const handleRgbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setRgb(val);
    const parts = val.split(',').map(s => s.trim());
    if (parts.length === 3 && parts.every(p => !isNaN(Number(p)) && Number(p) >= 0 && Number(p) <= 255 && p !== '')) {
      setError('');
      setHex(rgbToHex(parts[0], parts[1], parts[2]));
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8">
      <div className="flex justify-center">
        <div 
          className="w-32 h-32 rounded-2xl shadow-inner border border-gray-200 transition-colors duration-200"
          style={{ backgroundColor: hex.startsWith('#') && hex.length >= 4 ? hex : '#ffffff' }}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">HEX</label>
          <div className="relative">
            <input
              type="text"
              value={hex}
              onChange={handleHexChange}
              className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              placeholder="#000000"
            />
            <div className="absolute right-3 top-3 text-gray-400 select-none">#</div>
          </div>
        </div>

        <div className="flex justify-center text-gray-400">
           <RefreshCw size={20} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">RGB</label>
          <input
            type="text"
            value={rgb}
            onChange={handleRgbChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
            placeholder="255, 255, 255"
          />
        </div>
      </div>
    </div>
  );
};

const PxRemConverter = () => {
  const [px, setPx] = useState<number>(16);
  const [rem, setRem] = useState<number>(1);
  const [base, setBase] = useState<number>(16);

  const handlePxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setPx(val);
    setRem(val / base);
  };

  const handleRemChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setRem(val);
    setPx(val * base);
  };

  const handleBaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setBase(val);
    setRem(px / val);
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-4 mb-8 bg-blue-50 p-4 rounded-lg text-blue-800 text-sm">
        <span className="font-semibold whitespace-nowrap">Base Size:</span>
        <input 
          type="number" 
          value={base}
          onChange={handleBaseChange}
          className="w-20 px-2 py-1 border border-blue-200 rounded bg-white"
        />
        <span>px</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Pixels (px)</label>
          <input
            type="number"
            value={px}
            onChange={handlePxChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-lg"
          />
        </div>

        <div className="pt-6 text-gray-400">
          <ArrowRight size={24} />
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">REM</label>
          <input
            type="number"
            value={rem}
            onChange={handleRemChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-lg"
            step="0.0625"
          />
        </div>
      </div>
      
      <div className="mt-8 text-center text-gray-500 text-sm">
        Standard browser default is 16px = 1rem.
      </div>
    </div>
  );
};
