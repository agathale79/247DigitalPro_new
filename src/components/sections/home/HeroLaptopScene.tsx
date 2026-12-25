"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Dashboard } from "@/components/products/LaptopDashboard";

/** Size of /images/hero/laptop.webp, and its four screen corners (clockwise from top left). */
const PHOTO_W = 1248;
const PHOTO_H = 824;
const SCREEN = [
  [431, 47],
  [1214, 29],
  [1197, 622],
  [416, 538],
] as const;

/** Size the dashboard is drawn at before it is fitted to the screen. */
const DASH_W = 900;
const DASH_H = 600;

/** CSS transform that maps the flat dashboard onto the angled screen. */
function fitToScreen(scale: number) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = SCREEN.map(([x, y]) => [x * scale, y * scale]);
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const h = (dx1 * sy - sx * dy1) / den;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  const m = [a / DASH_W, d / DASH_W, 0, g / DASH_W, b / DASH_H, e / DASH_H, 0, h / DASH_H, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.join(",")})`;
}

/** A photo of a laptop showing the JobFlow dashboard with sample data. */
export function HeroLaptopScene() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / PHOTO_W);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="relative aspect-[1248/824] w-full">
      <Image
        src="/images/hero/laptop.webp"
        alt=""
        width={PHOTO_W}
        height={PHOTO_H}
        priority
        className="h-full w-full drop-shadow-[0_24px_24px_rgba(13,31,60,0.25)]"
      />
      {/* One combined transform, so the text is only resampled once. */}
      {scale !== null && (
        <div
          aria-hidden
          className="absolute left-0 top-0 origin-top-left overflow-hidden bg-white"
          style={{ width: DASH_W, height: DASH_H, transform: fitToScreen(scale) }}
        >
          <Dashboard />
        </div>
      )}
    </div>
  );
}
