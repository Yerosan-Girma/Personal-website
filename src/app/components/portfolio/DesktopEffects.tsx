import { useEffect, useState, lazy, Suspense } from "react";

const SmoothScroll = lazy(() =>
  import("./SmoothScroll").then((m) => ({ default: m.SmoothScroll }))
);
const CustomCursor = lazy(() =>
  import("./CustomCursor").then((m) => ({ default: m.CustomCursor }))
);
const InteractiveEffects = lazy(() =>
  import("./InteractiveEffects").then((m) => ({ default: m.InteractiveEffects }))
);

function matchesDesktopFinePointer() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return (
    window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Mounts desktop-only pointer, 3D card tilt, and smooth-wheel effects exclusively
 * on large fine-pointer viewports, keeping mobile touch scrolling 100% native.
 */
export function DesktopEffects({ paused = false }: { paused?: boolean }) {
  const [enabled, setEnabled] = useState(matchesDesktopFinePointer);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const queries = [
      window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)"),
      window.matchMedia("(prefers-reduced-motion: reduce)"),
    ];
    const sync = () => setEnabled(matchesDesktopFinePointer());
    sync();
    queries.forEach((mq) => mq.addEventListener("change", sync));
    return () => queries.forEach((mq) => mq.removeEventListener("change", sync));
  }, []);

  if (!enabled) return null;

  return (
    <Suspense fallback={null}>
      <SmoothScroll paused={paused} />
      {!paused && <CustomCursor />}
      {!paused && <InteractiveEffects />}
    </Suspense>
  );
}
