"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function GroupDropdown({ group, children }: { group: string; children: React.ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    function dismiss(event: PointerEvent) {
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) details.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <details
      ref={detailsRef}
      name="tool-navigation"
      className="nav-group"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="nav-trigger">
        {group}<ChevronDown size={13} aria-hidden="true" />
      </summary>
      <ul className="nav-panel" onClick={() => { if (detailsRef.current) detailsRef.current.open = false; }}>
        {children}
      </ul>
    </details>
  );
}
