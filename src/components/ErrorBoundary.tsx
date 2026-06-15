import React from "react";

type State = { hasError: boolean; error?: Error };

export default class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, State> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: any) {
    // Log to console and keep app from being completely blank
    // In production you might send this to an error tracking service
    // eslint-disable-next-line no-console
    console.error("Uncaught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-white text-neutral-900">
          <div className="max-w-2xl text-center">
            <h1 className="text-2xl font-bold mb-2">Ocorreu um erro ao carregar o site</h1>
            <p className="mb-4">Por favor, verifique o console para detalhes. Iremos registrar o problema.</p>
            <pre className="text-left text-xs bg-neutral-100 p-3 rounded max-h-72 overflow-auto">{this.state.error?.message}</pre>
          </div>
        </div>
      );
    }

    return this.props.children as React.ReactElement;
  }
}
