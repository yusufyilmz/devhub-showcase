import "./sites.css";

const dotPositions = ["top-0 left-1/2", "top-1/2 left-full", "top-full left-1/2", "top-1/2 left-0"];

export function HomeHeroOrbit() {
  return (
    <div
      aria-hidden="true"
      className="home-hero-orbit pointer-events-none relative isolate mx-auto aspect-square w-[calc(100%-0.5rem)] max-w-[400px] @min-[67rem]:max-w-[510px]"
    >
      <div className="home-hero-orbit-light" />
      <div className="home-orbit home-orbit-a" />
      <div className="home-orbit home-orbit-b" />
      <div className="home-orbit home-orbit-c">
        {dotPositions.map((position) => (
          <span
            className={`absolute size-3 -translate-1/2 rounded-full border-2 border-background bg-primary opacity-80 shadow-[0_0_14px_var(--primary)] ${position}`}
            key={position}
          />
        ))}
      </div>
    </div>
  );
}
