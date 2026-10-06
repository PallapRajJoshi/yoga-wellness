/** Animated "scroll" cue linking to the next section. */
export function ScrollIndicator({ label = "Scroll", target }: { label?: string; target: string }) {
  return (
    <a
      href={target}
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-forest-600 transition-colors hover:text-forest md:flex"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-forest/15">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollCue bg-forest" />
      </span>
    </a>
  );
}
