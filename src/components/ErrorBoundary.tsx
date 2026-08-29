import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Trash2 } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught React Error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReset = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {
      // ignore
    }
    window.location.reload();
  };

  private handleTryAgain = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#1A0F0A] text-white p-6 sm:p-12 flex flex-col items-center justify-center font-sans">
          <div className="max-w-2xl w-full bg-[#2A1810] border border-red-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 text-red-400">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold font-serif text-white">Client-Side Rendering Exception</h1>
                <p className="text-xs text-red-300">An unexpected runtime error occurred during view rendering.</p>
              </div>
            </div>

            {/* Error Message */}
            <div className="bg-[#120A07] p-4 rounded-2xl border border-red-900/50 space-y-2">
              <div className="text-xs font-bold text-red-400 uppercase tracking-wider">Error Details</div>
              <pre className="text-xs text-red-200 font-mono whitespace-pre-wrap break-all">
                {this.state.error?.toString()}
              </pre>
            </div>

            {/* Component Stack Trace */}
            {this.state.errorInfo?.componentStack && (
              <div className="bg-[#120A07] p-4 rounded-2xl border border-white/10 space-y-2 max-h-48 overflow-y-auto">
                <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Component Stack</div>
                <pre className="text-[11px] text-stone-300 font-mono whitespace-pre-wrap break-all">
                  {this.state.errorInfo.componentStack}
                </pre>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleTryAgain}
                className="px-5 py-2.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <RefreshCw size={14} />
                <span>Try Recovering View</span>
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="px-5 py-2.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <Trash2 size={14} />
                <span>Clear Cache & Restart</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
