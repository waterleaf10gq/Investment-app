
import React from 'react';
import type { ToastData } from '../types';
import { CheckCircleIcon, XCircleIcon, XIcon } from './icons/Icons';

interface ToastProps {
  toasts: ToastData[];
}

export const Toast: React.FC<ToastProps> = ({ toasts }) => {
  return (
    <div className="fixed top-5 right-5 z-[100] w-full max-w-sm space-y-3">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`
            flex items-start p-4 rounded-xl shadow-lg
            ${toast.type === 'success' ? 'bg-green-50 dark:bg-green-900/50' : 'bg-red-50 dark:bg-red-900/50'}
            animate-fade-in-right
          `}
        >
          <div className="flex-shrink-0">
            {toast.type === 'success' ? (
              <CheckCircleIcon className="w-6 h-6 text-green-500" />
            ) : (
              <XCircleIcon className="w-6 h-6 text-red-500" />
            )}
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className={`text-sm font-semibold ${toast.type === 'success' ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
              {toast.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
