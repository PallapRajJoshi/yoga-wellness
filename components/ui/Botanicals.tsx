/** Decorative hand-drawn botanical shapes used with <FloatingElement>. All aria-hidden. */

export function LeafShape({ className, tone = "#8FA88A" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden="true">
      <path d="M40 4C66 30 72 70 40 116 8 70 14 30 40 4Z" fill={tone} fillOpacity=".55" />
      <path d="M40 18v94M40 46l-14-10M40 62l16-12M40 80l-15-11M40 96l13-10" stroke="#FAF6EF" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function LotusShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      <path d="M60 6c10 12 10 36 0 58-10-22-10-46 0-58Z" fill="#C9A45C" fillOpacity=".75" />
      <path d="M60 64C46 58 34 44 32 26c16 2 26 18 28 38Z" fill="#C77D5C" fillOpacity=".55" />
      <path d="M60 64c14-6 26-20 28-38-16 2-26 18-28 38Z" fill="#C77D5C" fillOpacity=".55" />
      <path d="M60 66C42 66 22 58 10 44c18-4 38 4 50 22Z" fill="#8FA88A" fillOpacity=".55" />
      <path d="M60 66c18 0 38-8 50-22-18-4-38 4-50 22Z" fill="#8FA88A" fillOpacity=".55" />
    </svg>
  );
}

export function SprigShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 140" className={className} aria-hidden="true" fill="none">
      <path d="M30 136C30 96 28 52 34 6" stroke="#445A41" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
      {[24, 46, 68, 90, 112].map((y, i) => (
        <ellipse
          key={y}
          cx={i % 2 ? 42 : 18}
          cy={y}
          rx="11"
          ry="5"
          transform={`rotate(${i % 2 ? -30 : 30} ${i % 2 ? 42 : 18} ${y})`}
          fill="#8FA88A"
          fillOpacity=".5"
        />
      ))}
    </svg>
  );
}

export function Blob({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`blob pointer-events-none absolute ${className ?? ""}`} />;
}
