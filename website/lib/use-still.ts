"use client";

import { useMedia } from "./use-media";

// True while the visitor's device asks for reduced motion. Motion's own hook reads the setting once; this one also
// follows a change made while the page is open, and starts as false on the server so the first render always matches.
export const useStill = () => useMedia("(prefers-reduced-motion: reduce)");
