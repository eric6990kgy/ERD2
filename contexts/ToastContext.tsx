import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { X, CheckCircle, Info, Heart } from 'lucide-react';

export type ToastType = 'success' | 'info' | 'love';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: number) => void;
  toasts: Toast[];
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast, toasts }}>
      {children}
      
      {/* Toast Container Rendered Here Globally */}
      <div className="fixed top-24 right-4 z-[70] flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
           <div 
             key={toast.id}
             className="pointer-events-auto bg-white/90 backdrop-blur-md border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-lg p-4 flex items-center gap-3 min-w-[300px] animate-slide-in-right overflow-hidden relative"
           >
             <div className={`shrink-0 ${toast.type === 'love' ? 'text-red-500' : 'text-frenchNavy'}`}>
               {toast.type === 'success' && <CheckCircle size={20} />}
               {toast.type === 'info' && <Info size={20} />}
               {toast.type === 'love' && <Heart size={20} fill="currentColor" />}
             </div>
             
             <p className="text-sm font-medium text-frenchNavy flex-1">{toast.message}</p>
             
             <button 
                onClick={() => removeToast(toast.id)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
             >
               <X size={16} />
             </button>

             {/* Progress Bar */}
             <div className="absolute bottom-0 left-0 h-0.5 bg-mutedGold animate-progress-bar"></div>
           </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};