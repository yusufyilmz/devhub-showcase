/** The V12 hero backdrop: glow, three slow orbit rings and the MyDevStudio mark. Decorative only. */
export function HomeHeroOrbit() {
  return (
    <div aria-hidden="true" className="home-hero-orbit">
      <div className="home-hero-orbit-light" />
      <div className="home-orbit home-orbit-a" />
      <div className="home-orbit home-orbit-b" />
      <div className="home-orbit home-orbit-c" />
      <div className="home-orbit-mark">
        M<span>✳</span>
      </div>
    </div>
  );
}
