import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), {
  ssr: false,
});

class BackgroundBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function DynamicThreeBackground() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduce) return undefined;
    const query = window.matchMedia("(min-width: 768px)");
    let idleId = 0;
    let timeoutId = 0;

    const arm = () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      if (!query.matches) {
        setShow(false);
        return;
      }
      const start = () => setShow(true);
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(start, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(start, 600);
      }
    };

    arm();
    query.addEventListener("change", arm);
    return () => {
      query.removeEventListener("change", arm);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [reduce]);

  if (!show) return null;

  return (
    <BackgroundBoundary>
      <ThreeBackground />
    </BackgroundBoundary>
  );
}
