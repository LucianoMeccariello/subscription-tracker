import React from 'react';
import { DollarSign, Calendar } from 'lucide-react';

export default function Dashboard({ subscriptions }) {
  const calculateTotals = () => {
    let monthlyTotal = 0;
    let annualTotal = 0;

    subscriptions.forEach(sub => {
      const cost = parseFloat(sub.cost);
      if (isNaN(cost)) return;

      // Assuming we normalize everything to the first currency we see for MVP simplicity,
      // or we can just sum numbers if user sticks to one currency.
      // We will just sum up the raw numbers.

      if (sub.cycle === 'Monthly') {
        monthlyTotal += cost;
        annualTotal += cost * 12;
      } else {
        annualTotal += cost;
        monthlyTotal += cost / 12;
      }
    });

    return { monthlyTotal, annualTotal };
  };

  const { monthlyTotal, annualTotal } = calculateTotals();

  // Pick currency from the first sub, default to €
  const currencySymbol = subscriptions.length > 0 ? subscriptions[0].currency : '€';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-fade-in">
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Calendar size={64} />
        </div>
        <div className="relative z-10">
          <p className="text-zinc-400 font-medium mb-1">Total Monthly</p>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-4xl font-bold text-white">
              {currencySymbol}{monthlyTotal.toFixed(2)}
            </h2>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
      </div>

      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <DollarSign size={64} />
        </div>
        <div className="relative z-10">
          <p className="text-zinc-400 font-medium mb-1">Total Annual</p>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-4xl font-bold text-white">
              {currencySymbol}{annualTotal.toFixed(2)}
            </h2>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
      </div>
    </div>
  );
}
