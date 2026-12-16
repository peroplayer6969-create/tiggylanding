const ITEMS = [
  "24/7 voice receptionist",
  "Speaks English, Hindi & Kannada",
  "Keeps your existing number",
  "Books into Google Sheets",
  "Zero missed calls",
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream">
            {item}
          </span>
          <span aria-hidden="true" className="mx-5 size-1.5 shrink-0 rounded-full bg-brand-400" />
        </li>
      ))}
    </ul>
  );
}

/** Slowly scrolling text strip summarising what Tiggy does. Pauses on hover. */
export function MarqueeStrip() {
  return (
    <div className="group overflow-hidden bg-charcoal-deep py-4" role="presentation">
      <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
        <MarqueeRow />
        <MarqueeRow hidden />
      </div>
    </div>
  );
}
