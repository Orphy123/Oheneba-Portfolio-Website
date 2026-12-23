import { Component, Suspense } from "react";

/** Shows 3D content if the browser can, and `fallback` while it loads or if it can't. */
class Optional3D extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    const { children, fallback = null } = this.props;
    return this.state.failed ? fallback : <Suspense fallback={fallback}>{children}</Suspense>;
  }
}

export default Optional3D;
