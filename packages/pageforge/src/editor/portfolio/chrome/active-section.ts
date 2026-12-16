export function currentPageSection(sections: readonly { id: string }[]): string {
  const visible = sections.filter(({ id }) => document.getElementById(id)?.getClientRects().length);
  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8
  )
    return visible.at(-1)?.id ?? "";
  return (
    visible
      .filter(
        ({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY) <=
          window.innerHeight * 0.35,
      )
      .at(-1)?.id ??
    visible[0]?.id ??
    ""
  );
}
