import React from 'react';
import { Trash2, AlertCircle, Calendar } from 'lucide-react';
import { format, differenceInDays, parseISO } from 'date-fns';

export default function SubscriptionList({ subscriptions, onDelete }) {
  if (subscriptions.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center mt-8 animate-slide-up">
        <p className="text-zinc-400">No subscriptions found. Add your first one above!</p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-4 animate-slide-up">
      <h3 className="text-xl font-semibold mb-4 text-zinc-100 flex items-center">
        <Calendar className="mr-2 text-indigo-400" size={20} />
        Your Subscriptions
      </h3>
      <div className="grid gap-4">
        {subscriptions.map(sub => {
          const nextDate = parseISO(sub.nextRenewal);
          const daysUntil = differenceInDays(nextDate, new Date());
          const isUrgent = daysUntil >= 0 && daysUntil <= 3;
          const isOverdue = daysUntil < 0;

          return (
            <div 
              key={sub.id} 
              className={`glass-panel rounded-xl p-4 flex items-center justify-between transition-all duration-300 glass-panel-hover relative overflow-hidden ${
                isUrgent ? 'border-red-500/50' : ''
              }`}
            >
              {isUrgent && (
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
              )}
              
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-zinc-100 text-lg">{sub.name}</h4>
                  {isUrgent && (
                    <span className="flex items-center text-xs font-medium text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full">
                      <AlertCircle size={12} className="mr-1" />
                      Renews in {daysUntil} {daysUntil === 1 ? 'day' : 'days'}
                    </span>
                  )}
                  {isOverdue && (
                    <span className="flex items-center text-xs font-medium text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
                      <AlertCircle size={12} className="mr-1" />
                      Overdue
                    </span>
                  )}
                </div>
                <div className="text-sm text-zinc-400 flex items-center space-x-4 mt-1">
                  <span>{sub.currency}{parseFloat(sub.cost).toFixed(2)} / {sub.cycle}</span>
                  <span>•</span>
                  <span>Next: {format(nextDate, 'MMM dd, yyyy')}</span>
                </div>
              </div>

              <button
                onClick={() => onDelete(sub.id)}
                className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-400/50"
                aria-label="Delete subscription"
              >
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
