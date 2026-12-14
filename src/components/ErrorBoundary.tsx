import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

// Shows a plain fallback instead of a blank page if a component throws
// while rendering. Deliberately has no dependencies on the rest of the
// app (language context, styles), since those may be what failed.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main
        style={{
          maxWidth: '36rem',
          margin: '20vh auto 0',
          padding: '0 1.5rem',
          fontFamily: 'system-ui, sans-serif',
          lineHeight: 1.5,
        }}
      >
        <h1 style={{ fontSize: '1.25rem', fontWeight: 500 }}>Bjørn Blom-Jensen</h1>
        <p>
          Noe gikk galt da siden skulle vises. <a href="/">Last inn på nytt</a>, eller send en e-post til{' '}
          <a href="mailto:bjorn@blom-jensen.no">bjorn@blom-jensen.no</a>.
        </p>
        <p lang="en">
          Something went wrong while loading the page. <a href="/">Reload</a>, or email{' '}
          <a href="mailto:bjorn@blom-jensen.no">bjorn@blom-jensen.no</a>.
        </p>
      </main>
    );
  }
}
