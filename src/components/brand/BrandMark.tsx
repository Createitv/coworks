export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#D97757" />
      <path
        d="M40.5 21.5C37.8 18.7 34.1 17 30 17C21.7 17 15 23.7 15 32C15 40.3 21.7 47 30 47C34.1 47 37.8 45.3 40.5 42.5"
        stroke="#FAF9F5"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M33.5 32H47.5M42 26.5L47.5 32L42 37.5"
        stroke="#FAF9F5"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="32" r="3.4" fill="#141413" />
    </svg>
  );
}
