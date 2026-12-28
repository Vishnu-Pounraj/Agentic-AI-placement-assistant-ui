import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected error occurred.",
    };
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="pp-auth-page">
          <div className="pp-auth-card" style={{ textAlign: "center" }}>
            <h2 style={{ marginTop: 0 }}>Something went wrong</h2>
            <p className="pp-muted">{this.state.message}</p>
            <button type="button" className="pp-btn pp-btn-primary" onClick={this.handleReload}>
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
