export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Logo SultengSiaga"
    >
      <defs>
        <linearGradient id="sulteng-merah" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f87171" />
          <stop offset="0.55" stopColor="#dc2626" />
          <stop offset="1" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id="sulteng-gelap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#64748b" />
          <stop offset="0.55" stopColor="#334155" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <path d="M50 12C42 5 27 6 21 15c-5 8 0 16 8 20l13 7c-5-9-13-12-14-18-1-7 8-11 16-9 3 1 5 2 6-3Z" fill="url(#sulteng-merah)" />
      <path
        d="M50 12C42 5 27 6 21 15c-5 8 0 16 8 20l13 7c-5-9-13-12-14-18-1-7 8-11 16-9 3 1 5 2 6-3Z"
        fill="url(#sulteng-gelap)"
        transform="rotate(180 32 32)"
      />
    </svg>
  );
}
