import React, { useEffect, useRef, useState } from 'react';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: (errorCode?: string | number) => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface TurnstileWidgetProps {
  siteKey: string;
  onTokenChange: (token: string | null) => void;
  resetSignal: number;
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  siteKey,
  onTokenChange,
  resetSignal,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbackRef = useRef(onTokenChange);
  callbackRef.current = onTokenChange;

  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const prevResetSignalRef = useRef(resetSignal);

  useEffect(() => {
    if (!siteKey) return;

    let cancelled = false;
    setLoadError(null);

    const cleanupWidget = () => {
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors if widget DOM was already detached
        }
        widgetIdRef.current = null;
      }
    };

    const mountWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) return;

      try {
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          callback: (token: string) => {
            setLoadError(null);
            callbackRef.current(token);
          },
          'expired-callback': () => {
            callbackRef.current(null);
          },
          'error-callback': (errorCode?: string | number) => {
            callbackRef.current(null);
            const code = errorCode !== undefined ? String(errorCode) : '';
            if (code.startsWith('110200') || code === '400020') {
              const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
              setLoadError(
                `Verification is not authorized for "${host}". Please use www.isolativeelectricals.com or add this hostname in Cloudflare Turnstile.`
              );
            } else {
              setLoadError(
                `Unable to connect to Cloudflare verification${code ? ` (code ${code})` : ''}. Disable ad blockers/VPN or click Retry.`
              );
            }
          },
        });
      } catch {
        callbackRef.current(null);
        setLoadError('Unable to initialize Cloudflare verification. Please click Retry.');
      }
    };

    if (window.turnstile) {
      mountWidget();
      return () => {
        cancelled = true;
        cleanupWidget();
      };
    }

    let scriptEl = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    if (
      scriptEl &&
      (scriptEl.dataset.cfStatus === 'error' ||
        (scriptEl.dataset.cfStatus === 'loaded' && !window.turnstile))
    ) {
      scriptEl.remove();
      scriptEl = null;
    }

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = TURNSTILE_SCRIPT_ID;
      scriptEl.src = TURNSTILE_SCRIPT_SRC;
      scriptEl.async = true;
      scriptEl.defer = true;
      scriptEl.dataset.cfStatus = 'loading';
      document.head.appendChild(scriptEl);
    }

    const handleLoad = () => {
      if (scriptEl) scriptEl.dataset.cfStatus = 'loaded';
      mountWidget();
    };

    const handleError = () => {
      if (scriptEl) scriptEl.dataset.cfStatus = 'error';
      if (cancelled) return;
      callbackRef.current(null);
      setLoadError(
        'Unable to load Cloudflare verification script. Check your connection or browser script blockers and click Retry.'
      );
    };

    scriptEl.addEventListener('load', handleLoad);
    scriptEl.addEventListener('error', handleError);

    return () => {
      cancelled = true;
      scriptEl?.removeEventListener('load', handleLoad);
      scriptEl?.removeEventListener('error', handleError);
      cleanupWidget();
    };
  }, [siteKey, retryCount]);

  useEffect(() => {
    if (resetSignal !== prevResetSignalRef.current) {
      prevResetSignalRef.current = resetSignal;
      if (resetSignal > 0 && widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
        callbackRef.current(null);
      }
    }
  }, [resetSignal]);

  if (!siteKey) return null;

  const handleRetry = () => {
    const staleScript = document.getElementById(TURNSTILE_SCRIPT_ID);
    if (staleScript && !window.turnstile) {
      staleScript.remove();
    }
    setLoadError(null);
    setRetryCount((prev) => prev + 1);
  };

  return (
    <div className="pt-1 space-y-2 max-w-full">
      <div ref={containerRef} className="max-w-full overflow-x-auto" />
      {loadError && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={handleRetry}
            className="font-semibold text-[#234075] underline hover:text-[#EA5B25] cursor-pointer shrink-0"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
};
