import Link from "next/link";

export function MarketplaceBrand({
  current,
  href,
  label,
}: {
  current?: "page";
  href: string;
  label: string;
}) {
  return (
    <Link
      aria-current={current}
      aria-label={label}
      className="inline-flex min-h-11 shrink-0 items-center rounded-sm font-display text-sm min-[360px]:text-lg leading-none font-bold tracking-tight text-foreground whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors duration-theme ease-theme hover:text-primary sm:text-[1.7rem]"
      href={href}
    >
      Mezatonline
      <span aria-hidden="true" className="text-brand-accent">
        .
      </span>
    </Link>
  );
}
