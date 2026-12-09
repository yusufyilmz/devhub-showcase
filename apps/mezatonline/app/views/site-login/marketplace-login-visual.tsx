import { Gavel } from "lucide-react";

export function MarketplaceLoginVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[clamp(9rem,15vw,12rem)] w-full max-w-xs place-self-center overflow-hidden"
    >
      <div className="absolute inset-bs-[5%] inset-s-[2%] w-[74%] overflow-hidden rounded-xl border border-primary/25 bg-card shadow-lg motion-safe:animate-view-reveal -rotate-6">
        <div className="aspect-[1.8] bg-secondary bg-[url('/pilot-clock.jpg')] bg-cover bg-center" />
        <div className="grid gap-1.5 p-3">
          <span className="h-1 w-1/2 rounded-full bg-brand-accent/70" />
          <span className="h-1 w-4/5 rounded-full bg-border" />
        </div>
      </div>
      <div className="absolute inset-e-[2%] inset-be-[5%] grid w-[42%] rotate-8 gap-2 rounded-xl border border-primary/25 bg-card p-3 shadow-lg motion-safe:animate-view-reveal">
        <span className="grid size-8 place-items-center rounded-lg bg-secondary text-brand-accent">
          <Gavel className="size-4" />
        </span>
        <span className="h-1 w-3/4 rounded-full bg-brand-accent/70" />
        <span className="h-1 w-1/2 rounded-full bg-border" />
      </div>
    </div>
  );
}
