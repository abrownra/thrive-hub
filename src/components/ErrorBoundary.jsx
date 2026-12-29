import { Component } from "react";

// If anything throws while rendering, show what happened and a reload button
// instead of React's default (an empty white page).
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container" role="alert">
        <h1 className="page-title">Something went wrong</h1>
        <p className="intro">THRIVE Hub hit an error loading this page.</p>
        <button type="button" className="btn btn-gold" onClick={() => location.reload()}>
          Reload page
        </button>
        <p style={{ marginTop: 20, fontSize: "0.85rem", opacity: 0.8 }}>
          Error details (send to support): {String(this.state.error?.message || this.state.error)}
        </p>
      </div>
    );
  }
}
