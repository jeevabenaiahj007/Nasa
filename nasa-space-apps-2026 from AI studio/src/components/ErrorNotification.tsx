import React from 'react';
import { useError, AppError } from '../context/ErrorContext';
import { AlertCircle, AlertTriangle, Info, X, RotateCcw, Copy, Check } from 'lucide-react';

export const ErrorNotification: React.FC = () => {
  const { errors, dismissError, clearAllErrors } = useError();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  if (errors.length === 0) return null;

  const copyErrorDetails = (err: AppError) => {
    const details = `[${err.severity?.toUpperCase() || 'ERROR'}] ${err.title}\nSource: ${err.source || 'NASA API Service'}\nStatus Code: ${err.statusCode || 'N/A'}\nMessage: ${err.message}\nTimestamp: ${new Date(err.timestamp).toISOString()}`;
    navigator.clipboard.writeText(details);
    setCopiedId(err.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <aside
      id="global-error-notifications-container"
      aria-label="System Notifications"
      className="fixed bottom-12 right-4 sm:right-6 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none"
    >
      {errors.map((err) => {
        const isError = err.severity === 'error';
        const isWarning = err.severity === 'warning';
        const isInfo = err.severity === 'info';

        return (
          <div
            key={err.id}
            id={`error-toast-${err.id}`}
            role="alert"
            className={`pointer-events-auto p-4 rounded-xl border shadow-2xl backdrop-blur-md transition-all animate-in slide-in-from-bottom-3 duration-200 flex flex-col gap-2 ${
              isError
                ? 'bg-slate-900/95 border-rose-500/60 shadow-rose-950/40 text-slate-100'
                : isWarning
                ? 'bg-slate-900/95 border-amber-500/60 shadow-amber-950/40 text-slate-100'
                : 'bg-slate-900/95 border-cyan-500/60 shadow-cyan-950/40 text-slate-100'
            }`}
          >
            {/* Header with icon, title, source, and close */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="shrink-0 mt-0.5">
                  {isError && <AlertCircle className="w-5 h-5 text-rose-400" />}
                  {isWarning && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  {isInfo && <Info className="w-5 h-5 text-cyan-400" />}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white tracking-wide truncate">
                      {err.title}
                    </h4>
                    {err.statusCode && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-slate-400">
                        HTTP {err.statusCode}
                      </span>
                    )}
                  </div>
                  {err.source && (
                    <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                      {err.source}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  id={`copy-err-btn-${err.id}`}
                  onClick={() => copyErrorDetails(err)}
                  className="p-1 text-slate-400 hover:text-slate-200 rounded hover:bg-slate-800 transition-colors"
                  title="Copy error details"
                >
                  {copiedId === err.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  id={`dismiss-err-btn-${err.id}`}
                  onClick={() => dismissError(err.id)}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
                  title="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Message Body */}
            <p className="text-xs text-slate-300 leading-relaxed font-normal pl-7.5">
              {err.message}
            </p>

            {/* Optional Retry Button if provided */}
            {err.retryAction && (
              <div className="pl-7.5 pt-1">
                <button
                  onClick={() => {
                    err.retryAction?.();
                    dismissError(err.id);
                  }}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retry Request</span>
                </button>
              </div>
            )}
          </div>
        );
      })}

      {errors.length > 1 && (
        <div className="flex justify-end pointer-events-auto pr-1">
          <button
            id="clear-all-errors-button"
            onClick={clearAllErrors}
            className="text-[11px] font-mono text-slate-400 hover:text-slate-200 underline transition-colors cursor-pointer"
          >
            Dismiss all ({errors.length})
          </button>
        </div>
      )}
    </aside>
  );
};
