"use client";

import { useEffect, useState } from "react";

// Scroll-driven scenes need a large screen and a visitor who is fine with
// motion. Everyone else gets a normal page.
const QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

export default function usePinned() {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setPinned(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return pinned;
}
