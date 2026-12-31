"use client";

import { useEffect, useState } from "react";

// Pages are prerendered, so a server-rendered year goes stale every
// 1 January until the next deploy. Render the build year first, then
// correct it to the visitor's current year on mount.
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
