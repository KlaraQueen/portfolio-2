import { useState, useEffect, useRef, useCallback } from "react";
import { hoverDesktop } from "../theme";

/** Po tapie mobile przeglądarki wysyłają sztuczne pointerdown/mousedown (jak mysz) — często z innym targetem i od razu czyściły wybór. */
const SYNTHETIC_MOUSE_AFTER_TOUCH_MS = 900;

function isEventInsideGrid(gridEl, e) {
  if (!gridEl) return false;
  const path =
    typeof e.composedPath === "function" ? e.composedPath() : [];
  if (path.length) {
    return path.some(
      (n) => n instanceof Element && gridEl.contains(n)
    );
  }
  const t = e.target;
  return t instanceof Node && gridEl.contains(t);
}

/**
 * Wybór kafelka: zostaje do wyjechania myszą z tego kafelka,
 * kliknięcia poza siatką lub Escape.
 *
 * Na dotyku NIE czyścimy przy pointerleave — mobile emuluje „leave” po tapie
 * i znikałby stan; dotyk: tylko tap poza siatką / Escape.
 */
export function useTileSelection() {
  const [selected, setSelected] = useState(null);
  const gridRef = useRef(null);
  const lastTouchPointerDownAt = useRef(0);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (e.pointerType === "touch") {
        lastTouchPointerDownAt.current = Date.now();
      }
      // Sztuczna „mysz” zaraz po dotyku — nie traktuj jako klik poza siatką
      if (
        e.pointerType === "mouse" &&
        Date.now() - lastTouchPointerDownAt.current <
          SYNTHETIC_MOUSE_AFTER_TOUCH_MS
      ) {
        return;
      }

      if (!isEventInsideGrid(gridRef.current, e)) {
        setSelected(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const select = useCallback((index, e) => {
    if (e && e.pointerType === "touch") {
      lastTouchPointerDownAt.current = Date.now();
    }
    setSelected(index);
  }, []);

  const onTilePointerLeave = useCallback((index, e) => {
    if (e.pointerType === "touch") return;
    if (typeof window !== "undefined" && window.matchMedia) {
      if (!window.matchMedia(hoverDesktop).matches) return;
    }
    setSelected((prev) => (prev === index ? null : prev));
  }, []);

  const clearSelection = useCallback(() => {
    setSelected(null);
  }, []);

  return { selected, select, onTilePointerLeave, clearSelection, gridRef };
}
