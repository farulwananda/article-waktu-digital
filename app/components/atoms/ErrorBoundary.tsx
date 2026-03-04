'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary component untuk menangkap error di child components
 * Production-grade error handling dengan graceful fallback
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Log ke error reporting service (contoh: Sentry)
    // Sentry.captureException(error, { extra: { componentStack: errorInfo.componentStack } });
    
    this.props.onError?.(error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="p-6">
          <Alert variant="destructive" className="border-[2px]">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="font-['Kalam'] text-lg">
              Oops! Terjadi kesalahan
            </AlertTitle>
            <AlertDescription className="font-['Patrick_Hand'] mt-2">
              {this.state.error?.message || 'Maaf, terjadi kesalahan yang tidak diharapkan.'}
            </AlertDescription>
            <button
              onClick={this.handleReset}
              className="mt-4 px-4 py-2 bg-foreground text-background rounded-md font-['Patrick_Hand'] 
                         border-[2px] border-foreground hover:bg-background hover:text-foreground 
                         transition-colors duration-200"
              style={{ borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }}
            >
              Coba Lagi
            </button>
          </Alert>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
