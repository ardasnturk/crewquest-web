const PATHS = {
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c2.5 2.6 4 6.2 4 10s-1.5 7.4-4 10c-2.5-2.6-4-6.2-4-10s1.5-7.4 4-10zM2 12h20",
  chevron: "M6 9l6 6 6-6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
  character: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 118 0v3",
  heart: "M12 21C5 15.5 3 12 3 8.8 3 6.2 5 4.5 7.2 4.5c1.7 0 3.3.9 4.8 3 1.5-2.1 3.1-3 4.8-3C19 4.5 21 6.2 21 8.8c0 3.200-2 6.700-9 12.200z",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C10 3 6 4 7 6s5 1 5 1zm0 0c2-4 6-3 5-1s-5 1-5 1z",
  widget: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  check: "M5 12.500l4.500 4.500L19 7.500",
  copy: "M9 9h11v11H9zM5 15V4h11",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function HeartGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={PATHS.heart} />
    </svg>
  );
}
