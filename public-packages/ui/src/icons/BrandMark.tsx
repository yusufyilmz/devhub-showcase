/** The platform monogram, drawn in the current color. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32">
      <rect fill="currentColor" height="30" opacity=".12" rx="9" width="30" x="1" y="1" />
      <path
        d="M9 23V10l7 8 7-8v13"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}
