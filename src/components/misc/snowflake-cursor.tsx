"use client";

import { useEffect, useRef, useState } from "react";

/** How far the flake closes the gap to the pointer each frame (0–1). */
const FOLLOW = 0.3;

/**
 * December cursor: a snowflake that trails the mouse in place of Blobity's
 * idle circle (Providers shrinks that circle to nothing). It inverts what is
 * under it like the blob, and fades out while the blob wraps an element
 * (Providers sets data-blob-active on <html>), so hover looks the same.
 */
const SnowflakeCursor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;
    let started = false;

    const tick = () => {
      pos.x += (target.x - pos.x) * FOLLOW;
      pos.y += (target.y - pos.y) * FOLLOW;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        // Appear at the pointer rather than gliding in from a corner.
        started = true;
        pos.x = target.x;
        pos.y = target.y;
        setVisible(true);
      }
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => started && setVisible(true);

    frame = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="b-snowcursor"
      data-visible={visible || undefined}
      aria-hidden="true"
    >
      <svg viewBox="-14 -14 28 28" width="28" height="28">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {[0, 60, 120].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              {/* One full arm through the centre, with a V near each tip. */}
              <path d="M0 -12 V12" />
              <path d="M-3.5 -9.5 L0 -6.5 L3.5 -9.5" />
              <path d="M-3.5 9.5 L0 6.5 L3.5 9.5" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default SnowflakeCursor;
