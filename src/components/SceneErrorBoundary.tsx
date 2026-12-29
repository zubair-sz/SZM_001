import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = {
  hasError: boolean;
};

/**
 * Isolates failures inside a 3D scene (e.g. a texture or asset that fails
 * to load) so they degrade to a static fallback instead of crashing the
 * rest of the page.
 */
export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D scene failed to render, falling back:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? <div className="absolute inset-0" />
      );
    }
    return this.props.children;
  }
}
