import React, { useState } from 'react';
import { ArrowRightLeft, Copy, Trash2, Check } from 'lucide-react';

export const Base64Converter = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = () => {
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch (e) {
      setError('Invalid input for ' + mode);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchMode = () => {
    setMode(mode === 'encode' ? 'decode' : 'encode');
    setInput(output);
    setOutput(input);
    setError('');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Base64 Converter</h2>

      <div className="flex flex-col gap-6">
        <div className="flex justify-end">
          <button
            onClick={switchMode}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
          >
            <ArrowRightLeft size={18} />
            Switch to {mode === 'encode' ? 'Decode' : 'Encode'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
              {mode === 'encode' ? 'Text Input' : 'Base64 Input'}
            </label>
            <textarea
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError('');
              }}
              className="w-full h-64 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm shadow-sm"
              placeholder={mode === 'encode' ? 'Type text here...' : 'Paste Base64 string here...'}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider flex justify-between items-center">
              <span>Result</span>
              {copied ? (
                 <span className="text-green-600 flex items-center gap-1 text-xs normal-case">
                   <Check size={14} /> Copied
                 </span>
              ) : null}
            </label>
            <div className="relative">
              <textarea
                readOnly
                value={output}
                className={`w-full h-64 p-4 border rounded-xl bg-gray-50 resize-none font-mono text-sm shadow-inner ${
                  error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Result will appear here..."
              />
              {output && (
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={handleCopy}
                    className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 text-gray-600 transition-all"
                    title="Copy to clipboard"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              )}
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <button
            onClick={handleConvert}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-semibold shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            {mode === 'encode' ? 'Encode to Base64' : 'Decode from Base64'}
          </button>
        </div>
      </div>
    </div>
  );
};
