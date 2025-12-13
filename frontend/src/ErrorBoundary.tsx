import React from "react";

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null; info: string | null }
> {
  constructor(props: any) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error, info: null };
  }

  componentDidCatch(error: Error, info: any) {
    // log if you want
    console.error("ErrorBoundary caught:", error, info);
    this.setState({ error, info: info?.componentStack ?? null });
  }

  render() {
    if (this.state.error) {
      return (
        <div className="p-6 text-red-700">
          <h2 className="text-lg font-bold">Application Error</h2>
          <p className="mt-2">{this.state.error.message}</p>
          <pre className="mt-4 text-xs whitespace-pre-wrap">{this.state.info}</pre>
        </div>
      );
    }
    return this.props.children as React.ReactElement;
  }
}