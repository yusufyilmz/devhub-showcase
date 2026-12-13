import { type ReactNode, useId } from "react";

import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
export type TeamLayoutMember = { id: string; name: string; role?: string; portrait: ReactNode };
export type TeamLayoutsProps = { title: string; members: readonly TeamLayoutMember[] } & (
  | { layout: "speakers" }
  | { layout: "contributors"; action: ReactNode }
);
export function TeamLayouts(props: TeamLayoutsProps) {
  const id = useId();
  const speakers = props.layout === "speakers";
  return (
    <section aria-labelledby={id} className="@container bg-background text-foreground">
      <div className="mx-auto grid max-w-[90rem] gap-6 px-5 py-10 @min-[48rem]:gap-10 @min-[48rem]:px-20 @min-[48rem]:py-16">
        <SectionHeading id={id} level={2} title={props.title} />
        <ul
          className={
            speakers
              ? "m-0 grid list-none grid-cols-2 gap-4 p-0 @min-[48rem]:grid-cols-4 @min-[48rem]:gap-6"
              : "m-0 flex list-none flex-wrap gap-2 p-0"
          }
        >
          {props.members.map((member) => (
            <li
              className={speakers ? "grid min-w-0 content-start gap-2" : "min-w-0"}
              key={member.id}
            >
              <div
                className={
                  speakers
                    ? "aspect-square overflow-hidden [&>*]:size-full [&_img]:object-cover"
                    : "size-12 overflow-hidden rounded-full [&>*]:size-full [&_img]:object-cover"
                }
              >
                {member.portrait}
              </div>
              {speakers ? (
                <div>
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  {member.role && <p className="text-sm text-muted-foreground">{member.role}</p>}
                </div>
              ) : (
                <span className="sr-only">{member.name}</span>
              )}
            </li>
          ))}
        </ul>
        {props.layout === "contributors" && <div>{props.action}</div>}
      </div>
    </section>
  );
}
