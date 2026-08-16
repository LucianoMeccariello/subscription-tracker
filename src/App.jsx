import React from 'react';
import { Shield } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Dashboard from './components/Dashboard';
import SubscriptionForm from './components/SubscriptionForm';
import SubscriptionList from './components/SubscriptionList';
import Settings from './components/Settings';

function App() {
  const [subscriptions, setSubscriptions] = useLocalStorage('privacy-subscriptions', []);

  const handleAddSubscription = (newSub) => {
    // Sort newly added subscriptions alongside existing ones
    setSubscriptions(prev => {
      const updated = [...prev, newSub];
      return sortSubscriptions(updated);
    });
  };

  const handleDeleteSubscription = (id) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
  };

  const handleImport = (importedData) => {
    // Basic validation could go here
    setSubscriptions(sortSubscriptions(importedData));
  };

  const sortSubscriptions = (subs) => {
    return subs.sort((a, b) => new Date(a.nextRenewal) - new Date(b.nextRenewal));
  };

  // Ensure they are sorted on load
  const sortedSubscriptions = sortSubscriptions([...subscriptions]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-10 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              SubTracker
            </h1>
            <p className="text-zinc-400 text-sm mt-1 flex items-center">
              <Shield size={14} className="mr-1 text-emerald-400" />
              100% Local & Privacy-First
            </p>
          </div>
        </header>

        <main>
          <Dashboard subscriptions={sortedSubscriptions} />
          
          <SubscriptionForm onAdd={handleAddSubscription} />
          
          <SubscriptionList 
            subscriptions={sortedSubscriptions} 
            onDelete={handleDeleteSubscription} 
          />

          <Settings 
            subscriptions={sortedSubscriptions} 
            onImport={handleImport} 
          />
        </main>
        
        <footer className="mt-16 text-center text-zinc-600 text-xs pb-8">
          <p>Data is stored locally in your browser. No trackers. No backend.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
