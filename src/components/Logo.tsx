export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Logo SultengSiaga"
    >
      <path
        d="M45 13c-5-6-18-6-22 2-4 9 5 13 12 16"
        fill="none"
        stroke="#dc2626"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M29 33c7 3 16 7 12 16-4 8-17 8-22 2"
        fill="none"
        stroke="#1e293b"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}
