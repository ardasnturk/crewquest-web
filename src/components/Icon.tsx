const PATHS = {
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c2.5 2.6 4 6.2 4 10s-1.5 7.4-4 10c-2.5-2.6-4-6.2-4-10s1.5-7.4 4-10zM2 12h20",
  chevron: "M6 9l6 6 6-6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
  character: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 118 0v3",
  star: "M12 2.8l2.800 5.800 6.300.900-4.600 4.400 1.100 6.300L12 17.200l-5.600 3 1.100-6.300L2.900 9.500l6.300-.900z",
  palette: "M12 3a9 9 0 100 18c1.100 0 1.800-.700 1.800-1.600 0-.500-.200-.800-.500-1.200-.300-.300-.500-.700-.500-1.200 0-.900.800-1.600 1.700-1.600H16.500A4.500 4.500 0 0021 10.900C21 6.500 17 3 12 3zM7.500 12.500h.01M9.500 8h.01M14.500 8h.01M17 11.500h.01",
  pin: "M12 22s-7-6.600-7-12.300A7 7 0 0119 9.700C19 15.400 12 22 12 22z",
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

/** The default points symbol (a star), filled. */
export function StarGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={PATHS.star} />
    </svg>
  );
}

/** The quest marker: a filled map pin carrying a "!" cut out in night. */
export function QuestPinGlyph({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={PATHS.pin} fill="currentColor" />
      <path d="M12 5.500v4.600" stroke="#12152B" strokeWidth={2.200} strokeLinecap="round" />
      <circle cx="12" cy="13.200" r="1.300" fill="#12152B" />
    </svg>
  );
}
