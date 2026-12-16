import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-[10px] bg-charcoal text-white shadow-soft ring-1 ring-white/25",
        className
      )}
    >
      <span className="text-[19px] font-extrabold leading-none tracking-tighter">t</span>
      <span className="absolute bottom-[7px] right-[8px] size-[5px] rounded-full bg-brand-500" />
    </span>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={cn(
          "text-[22px] font-extrabold leading-none tracking-tight",
          dark ? "text-white" : "text-ink"
        )}
      >
        tiggy <span className="font-semibold">voice</span>
        <span className="text-brand-500">.</span>
      </span>
    </span>
  );
}
