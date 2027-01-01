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
    container: 'bg-white border-emerald-200 text-[#0F2A56]',
    iconColor: 'text-emerald-700',
    Icon: CheckCircle2,
  },
  error: {
    container: 'bg-white border-red-200 text-[#0F2A56]',
    iconColor: 'text-red-700',
    Icon: AlertCircle,
  },
  warning: {
    container: 'bg-white border-[#FED7AA] text-[#0F2A56]',
    iconColor: 'text-[#B44B10]',
    Icon: AlertTriangle,
  },
  info: {
    container: 'bg-white border-[#CBD5E1] text-[#0F2A56]',
    iconColor: 'text-[#0F2A56]',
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
            className={`pointer-events-auto flex items-start gap-3 p-3 rounded-xl border shadow-md ${meta.container}`}
          >
            <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${meta.iconColor}`} />
            <div className="flex-1 min-w-0">
              {item.title && (
                <p className="text-xs font-semibold text-[#0F2A56]">{item.title}</p>
              )}
              <p className="text-xs text-[#334155] leading-relaxed mt-0.5 break-words">
                {item.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissFrontendNotification(item.id)}
              aria-label="Dismiss notification"
              className="p-1.5 text-[#526075] hover:text-[#0F2A56] rounded-md hover:bg-[#F5F7FA] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
