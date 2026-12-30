import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#F3EBDC] p-8 text-center text-[#2D0711]">
          <AlertCircle className="w-8 h-8 text-[#9E1C28] mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-[#4A0E1C]">
            {this.props.fallbackTitle || 'Something went wrong loading this section'}
          </h3>
          <p className="mt-2 text-sm text-[#2D0711]/75">
            Please refresh the page or try again shortly.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 inline-flex items-center rounded-full border border-[#4A0E1C] bg-[#4A0E1C] px-5 py-2 text-xs font-semibold tracking-wider text-[#F3D578] cursor-pointer hover:bg-[#26060E]"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
