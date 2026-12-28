import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { whenSectionsReady } from "../../utils/springPhysics";

/** Restore each history entry before paint, independently of the content entrance. */
export function PageTransition() {
  const { key, hash } = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const top = navigation === "POP" ? positions.current.get(key) : undefined;
    // Keep restored positions and deep links still. Only animate new route content.
    const main = document.querySelector("main");
    const enter = navigation !== "POP" && !hash;
    if (enter) main?.classList.add("route-enter");

    const remember = () => positions.current.set(key, window.scrollY);
    const restore = () => {
      const target = top == null && hash ? document.getElementById(hash.slice(1)) : null;
      // A fresh document already starts at the top. Avoid forcing layout before first paint.
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
        remember();
      } else {
        if (positions.current.size > 0) window.scrollTo({ top: top ?? 0, behavior: "instant" });
        positions.current.set(key, top ?? 0);
      }
      window.addEventListener("scroll", remember, { passive: true });
    };

    // The lazy portfolio sections must be present before restoring a deep position.
    const cancel = top || hash ? whenSectionsReady(restore) : restore();
    return () => {
      main?.classList.remove("route-enter");
      cancel?.();
      window.removeEventListener("scroll", remember);
    };
  }, [key, hash, navigation]);

  return null;
}
