const SEGMENTS = [0, 45, 90, 135, 180, 225, 270, 315];

export function OrangeSlice({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" className="fill-primary" />
      <circle cx="32" cy="32" r="25" className="fill-card" />
      {SEGMENTS.map((angle) => (
        <path
          key={angle}
          d="M32 29 L24.500 11.500 A22 22 0 0 1 39.500 11.500 Z"
          className="fill-primary-glow"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
    </svg>
  );
}
