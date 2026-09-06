import React, { createContext, useContext, useState, useCallback } from 'react';

export type ErrorSeverity = 'error' | 'warning' | 'info';

export interface AppError {
  id: string;
  title: string;
  message: string;
  severity?: ErrorSeverity;
  source?: string;
  statusCode?: number;
  timestamp: number;
  retryAction?: () => void | Promise<void>;
  autoDismissMs?: number;
}

export interface ErrorContextValue {
  errors: AppError[];
  showError: (error: Omit<AppError, 'id' | 'timestamp'>) => string;
  dismissError: (id: string) => void;
  clearAllErrors: () => void;
}

const ErrorContext = createContext<ErrorContextValue | undefined>(undefined);

export const ErrorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [errors, setErrors] = useState<AppError[]>([]);

  const dismissError = useCallback((id: string) => {
    setErrors((prev) => prev.filter((err) => err.id !== id));
  }, []);

  const clearAllErrors = useCallback(() => {
    setErrors([]);
  }, []);

  const showError = useCallback(
    (errorData: Omit<AppError, 'id' | 'timestamp'>): string => {
      const id = `err-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const newError: AppError = {
        ...errorData,
        id,
        timestamp: Date.now(),
        severity: errorData.severity || 'error',
      };

      setErrors((prev) => [newError, ...prev].slice(0, 5)); // Keep max 5 recent notifications

      // Auto dismiss if configured (default 8000ms for errors, 5000ms for warnings/info)
      const timeoutMs = errorData.autoDismissMs ?? (errorData.severity === 'error' ? 8000 : 5000);
      if (timeoutMs > 0) {
        setTimeout(() => {
          dismissError(id);
        }, timeoutMs);
      }

      return id;
    },
    [dismissError]
  );

  return (
    <ErrorContext.Provider value={{ errors, showError, dismissError, clearAllErrors }}>
      {children}
    </ErrorContext.Provider>
  );
};

export const useError = (): ErrorContextValue => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
};
