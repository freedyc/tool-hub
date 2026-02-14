import React, { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, Check, Copy, X } from 'lucide-react';

export const DataURIConverter = () => {
  const [activeTab, setActiveTab] = useState<'file' | 'text'>('file');
  const [output, setOutput] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [mimeType, setMimeType] = useState('text/plain');
  const [textInput, setTextInput] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(2) + ' KB');
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setOutput(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleGenerateFromText = () => {
    const encoded = encodeURIComponent(textInput);
    // basic generation, usually base64 is preferred for data URIs to handle special chars better, 
    // but simpler format is data:mime,content. 
    // Let's use base64 for robustness.
    const b64 = btoa(textInput);
    setOutput(`data:${mimeType};base64,${b64}`);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clear = () => {
    setOutput('');
    setFileName('');
    setFileSize('');
    setTextInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Data URI Generator</h2>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => { setActiveTab('file'); clear(); }}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'file' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            File to Data URI
          </button>
          <button
            onClick={() => { setActiveTab('text'); clear(); }}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'text' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Text to Data URI
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'file' ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={() => setIsDragOver(false)}
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-all ${
                isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              {fileName ? (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                    <FileText size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{fileName}</h3>
                  <p className="text-gray-500 mt-1">{fileSize}</p>
                  <button
                    onClick={clear}
                    className="mt-4 text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                  >
                    <X size={16} /> Remove File
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-100 group-hover:text-blue-500 transition-colors">
                    <Upload size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700">Click to upload or drag and drop</h3>
                  <p className="text-gray-500 mt-2 text-sm">Supports images, text, fonts, etc.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">MIME Type</label>
                <input
                  type="text"
                  value={mimeType}
                  onChange={(e) => setMimeType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. text/html, application/json"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  placeholder="Type your content here..."
                />
              </div>
              <button
                onClick={handleGenerateFromText}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Generate Data URI
              </button>
            </div>
          )}

          {output && (
            <div className="mt-8 pt-8 border-t border-gray-200">
               <div className="flex justify-between items-center mb-2">
                 <h3 className="font-semibold text-gray-800">Generated Data URI</h3>
                 {copied ? (
                    <span className="text-green-600 flex items-center gap-1 text-sm font-medium">
                      <Check size={16} /> Copied!
                    </span>
                 ) : (
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      <Copy size={16} /> Copy to Clipboard
                    </button>
                 )}
               </div>
               <textarea
                 readOnly
                 value={output}
                 className="w-full h-32 p-3 bg-gray-50 border border-gray-200 rounded-lg font-mono text-xs text-gray-600 break-all resize-none focus:outline-none"
               />
               <p className="text-xs text-gray-400 mt-2 text-right">
                 Length: {output.length.toLocaleString()} chars
               </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
