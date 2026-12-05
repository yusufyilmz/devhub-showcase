import { getPortfolioCopy } from "@shared/config";

import { StudioButton } from "../../buttons/studio-button";
import { SheetClose } from "../../components/sheet";
import type { MenuItemsOptions } from "./types";

export function MenuItems({
  language = "en",
  hiddenLinks = [],
  closeOnSelect = false,
}: MenuItemsOptions) {
  const text = getPortfolioCopy(language);
  const items = [
    ["#about-me", text.about],
    ["#experiences", text.navExperience],
    ["#projects", text.navProjects],
    ["#skills", text.skills],
    ["#educations", text.navEducation],
    ["#referrals", text.navTestimonials],
  ];
  return (
    <>
      {items
        .filter(([id]) => !hiddenLinks.includes(id ?? ""))
        .map(([id, title]) => {
          const link = (
            <StudioButton href={id} key={id} variant="text">
              {title}
            </StudioButton>
          );
          return closeOnSelect ? (
            <SheetClose asChild key={id}>
              {link}
            </SheetClose>
          ) : (
            link
          );
        })}
    </>
  );
}
