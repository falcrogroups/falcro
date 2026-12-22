"use client";

import { useCallback, useSyncExternalStore } from "react";

// Follows a media query while the page is open. False on the server, so the first render always matches.
export function useMedia(query: string) {
  const watch = useCallback(
    (changed: () => void) => {
      const q = window.matchMedia(query);
      q.addEventListener("change", changed);
      return () => q.removeEventListener("change", changed);
    },
    [query],
  );
  return useSyncExternalStore(watch, () => window.matchMedia(query).matches, () => false);
}

// Below this width nothing on the page may be moved by script while the finger scrolls: a phone scrolls on its own
// thread, so anything that follows from script arrives late and shows as lag.
export const usePhone = () => useMedia("(max-width: 767px)");
