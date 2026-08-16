import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { PlusCircle } from 'lucide-react';

export default function SubscriptionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    currency: '€',
    cycle: 'Monthly',
    nextRenewal: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.cost || !formData.nextRenewal) return;

    onAdd({
      ...formData,
      id: uuidv4(),
      cost: parseFloat(formData.cost)
    });

    setFormData(prev => ({
      ...prev,
      name: '',
      cost: '',
      nextRenewal: new Date().toISOString().split('T')[0]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 mb-8 animate-slide-up">
      <h3 className="text-xl font-semibold mb-4 text-zinc-100">Add New Subscription</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <label className="block text-xs font-medium text-zinc-400 mb-1">Service Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Netflix" 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
            required 
          />
        </div>
        
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">Cost</label>
          <div className="flex">
            <select 
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="bg-zinc-900/50 border border-zinc-800 border-r-0 rounded-l-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            >
              <option value="€">€</option>
              <option value="$">$</option>
              <option value="£">£</option>
            </select>
            <input 
              type="number" 
              name="cost"
              value={formData.cost}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="9.99" 
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-r-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
              required 
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">Billing Cycle</label>
          <select 
            name="cycle"
            value={formData.cycle}
            onChange={handleChange}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          >
            <option value="Monthly">Monthly</option>
            <option value="Annual">Annual</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">Next Renewal</label>
          <input 
            type="date" 
            name="nextRenewal"
            value={formData.nextRenewal}
            onChange={handleChange}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            required 
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button 
          type="submit" 
          className="flex items-center px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 focus:ring-offset-zinc-950 shadow-lg shadow-indigo-500/20"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Add Subscription
        </button>
      </div>
    </form>
  );
}
