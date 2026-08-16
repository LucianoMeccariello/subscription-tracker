import React, { useRef } from 'react';
import { Download, Upload, ShieldCheck } from 'lucide-react';

export default function Settings({ subscriptions, onImport }) {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const dataStr = JSON.stringify(subscriptions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `subscriptions-backup-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        if (Array.isArray(importedData)) {
          onImport(importedData);
          alert('Data imported successfully!');
        } else {
          alert('Invalid format. Please upload a valid JSON array.');
        }
      } catch (error) {
        console.error('Error parsing JSON:', error);
        alert('Error parsing JSON file.');
      }
      // Reset input
      event.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 mt-12 animate-slide-up bg-zinc-900/40 border-t border-zinc-800/50">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-100 flex items-center mb-1">
            <ShieldCheck className="mr-2 text-emerald-400" size={20} />
            Privacy-First Backup
          </h3>
          <p className="text-sm text-zinc-400 max-w-md">
            Your data never leaves this device. It is stored securely in your browser. 
            Export your data to a file to create a backup, or import a previous backup.
          </p>
        </div>
        
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button
            onClick={handleExport}
            className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-600"
          >
            <Download size={16} className="mr-2" />
            Export JSON
          </button>
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-600"
          >
            <Upload size={16} className="mr-2" />
            Import JSON
          </button>
          <input
            type="file"
            accept=".json,application/json"
            ref={fileInputRef}
            onChange={handleImport}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}
