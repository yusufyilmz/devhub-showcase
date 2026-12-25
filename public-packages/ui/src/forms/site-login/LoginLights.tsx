import { Background } from "../../layout/background";

// Soft decorative light layers of the sign-in screen. They use theme colors only, and each
// caller places them inside a positioned parent.

/** Grain over the whole window, staying put while the page scrolls. */
export function LoginGrain() {
  return (
    <Background
      aria-hidden="true"
      className="pointer-events-none fixed! inset-0 -z-10"
      data-light="grain"
      effect="grain"
      radius="none"
      surface="transparent"
    />
  );
}

/** A glow behind the sign-in card. */
export function LoginMesh() {
  return (
    <Background
      aria-hidden="true"
      className="pointer-events-none absolute! -inset-x-4 -inset-y-12 -z-10 opacity-30 [mask-image:radial-gradient(closest-side,black_35%,transparent)]"
      data-light="mesh"
      effect="mesh"
      radius="none"
      surface="transparent"
    />
  );
}

/** Folded paper and orbit rings behind the headline. */
export function LoginEditorialLights() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-8 -bottom-4 -z-10 overflow-hidden [mask-image:radial-gradient(closest-side,black_35%,transparent)]"
        data-light="fold"
      >
        <span className="absolute -top-1/4 left-[36%] h-[150%] w-[52%] rotate-[18deg] bg-primary/6" />
        <span className="absolute top-[4%] left-[74%] h-[86%] w-[46%] -rotate-[20deg] bg-foreground/4" />
        <span className="absolute -top-1/4 left-[44%] h-[150%] w-[14%] rotate-[18deg] bg-linear-to-r from-transparent via-primary/15 to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 -z-10 aspect-square w-[min(36rem,90%)]"
        data-light="orbit"
      >
        <span className="absolute -inset-1/4 rounded-full bg-radial from-primary/15 to-transparent to-65%" />
        <span className="absolute inset-0 rounded-full border border-primary/15" />
        <span className="absolute inset-[9%] rounded-full border border-primary/25" />
        <span className="absolute inset-[18%] rounded-full border border-primary/30" />
        <span className="absolute top-[13%] left-[13%] size-3 rounded-full bg-primary/80 shadow-lg shadow-primary" />
        <span className="absolute top-[13%] right-[13%] size-3 rounded-full bg-primary/80 shadow-lg shadow-primary" />
        <span className="absolute bottom-[13%] left-[13%] size-3 rounded-full bg-primary/80 shadow-lg shadow-primary" />
      </div>
    </>
  );
}
