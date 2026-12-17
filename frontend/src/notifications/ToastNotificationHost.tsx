import React, { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import {
  dismissFrontendNotification,
  subscribeToFrontendNotifications,
  type FrontendNotificationItem,
  type FrontendNotificationType,
} from './notificationService';

const STYLE_MAP: Record<
  FrontendNotificationType,
  { container: string; iconColor: string; Icon: React.FC<{ className?: string }> }
> = {
  success: {
    container: 'bg-white border-emerald-200 text-slate-900',
    iconColor: 'text-emerald-600',
    Icon: CheckCircle2,
  },
  error: {
    container: 'bg-white border-red-200 text-slate-900',
    iconColor: 'text-red-600',
    Icon: AlertCircle,
  },
  warning: {
    container: 'bg-white border-amber-200 text-slate-900',
    iconColor: 'text-amber-600',
    Icon: AlertTriangle,
  },
  info: {
    container: 'bg-white border-blue-200 text-slate-900',
    iconColor: 'text-[#234075]',
    Icon: Info,
  },
};

export const ToastNotificationHost: React.FC = () => {
  const [items, setItems] = useState<FrontendNotificationItem[]>([]);

  useEffect(() => {
    return subscribeToFrontendNotifications(setItems);
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {items.map((item) => {
        const meta = STYLE_MAP[item.type];
        const Icon = meta.Icon;
        return (
          <div
            key={item.id}
            role={item.type === 'error' ? 'alert' : 'status'}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-lg ${meta.container}`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${meta.iconColor}`} />
            <div className="flex-1 min-w-0">
              {item.title && (
                <p className="text-xs font-bold text-[#0F172A]">{item.title}</p>
              )}
              <p className="text-xs text-slate-600 leading-relaxed mt-0.5 break-words">
                {item.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissFrontendNotification(item.id)}
              aria-label="Dismiss notification"
              className="p-2 text-slate-600 hover:text-slate-700 rounded-md hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
