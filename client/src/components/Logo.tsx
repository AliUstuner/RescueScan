export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="RescueScan"
    >
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E6FD9" />
          <stop offset="100%" stopColor="#00B4D8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0F1E35" />
      <path
        d="M32 10 L50 22 V42 C50 49 42 54 32 58 C22 54 14 49 14 42 V22 Z"
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="3"
      />
      <path
        d="M28 30 H36 M32 26 V34"
        stroke="#E53935"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="42" r="2.5" fill="#00B4D8" />
    </svg>
  );
}
