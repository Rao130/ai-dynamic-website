"use client";

import { useEffect, useState } from "react";

/**
 * Simple character-by-character typing effect. Re-runs whenever `text`
 * changes, so it naturally replays every time the active industry (and
 * therefore the tagline) changes.
 */
export function TypingText({ text, speedMs = 45 }: { text: string; speedMs?: number }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speedMs);
    return () => clearInterval(interval);
  }, [text, speedMs]);

  return (
    <span>
      {displayed}
      <span className="inline-block w-[2px] h-[1em] bg-brand-primary ml-1 animate-pulse align-middle" />
    </span>
  );
}
