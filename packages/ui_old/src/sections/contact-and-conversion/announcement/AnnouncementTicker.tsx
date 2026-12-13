import { Sparkle } from "lucide-react";

export type AnnouncementTickerProps = {
  label: string;
  messages: readonly { id: string; text: string }[];
};

export function AnnouncementTicker({ label, messages }: AnnouncementTickerProps) {
  if (!messages.length) return null;
  return (
    <div
      className="@container min-w-0 bg-primary text-primary-foreground"
      data-section-type="announcement-ticker"
    >
      <section
        aria-label={label}
        className="overflow-x-auto focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users can scroll the announcements.
        tabIndex={0}
      >
        <ul className="flex min-w-max items-center justify-center gap-lg px-md py-4 text-sm leading-tight font-semibold @min-[50rem]:gap-xl @min-[50rem]:py-5">
          {messages.map(({ id, text }, index) => (
            <li className="flex items-center gap-xl" key={id}>
              {index > 0 && (
                <Sparkle
                  aria-hidden="true"
                  className="hidden size-4 fill-current @min-[50rem]:block"
                />
              )}
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
