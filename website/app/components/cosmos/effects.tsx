import { useEffect } from "react";
import { FINE_POINTER_MOTION } from "../../lib/motion";
import { GLOW_SELECTOR } from "../fx/engine";

/** Update only the card under a precise pointer. Native cursors and controls
 * stay in place, and no animation loop runs while a visitor is reading. */
export function CosmosEffects() {
  useEffect(() => {
    const media = matchMedia(FINE_POINTER_MOTION);
    let frame = 0;
    function highlight(event: PointerEvent) {
      cancelAnimationFrame(frame);
      const card =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(GLOW_SELECTOR)
          : null;
      if (!card || event.pointerType === "touch") return;
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        card.style.setProperty(
          "--tilt-x",
          (x / rect.width - 0.5) * 1.5 + "deg",
        );
        card.style.setProperty(
          "--tilt-y",
          (0.5 - y / rect.height) * 1.5 + "deg",
        );
      });
    }
    function stop() {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", highlight);
    }
    function sync() {
      stop();
      if (media.matches)
        document.addEventListener("pointermove", highlight, { passive: true });
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      stop();
      media.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
