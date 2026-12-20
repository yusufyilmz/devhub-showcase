import type { ProfileSnapshot } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";

type Props = {
  dirty: boolean;
  lang: "en" | "tr";
  snapshot: Pick<ProfileSnapshot, "revision"> & { id: string };
};

export function CvDownloads({ dirty, lang, snapshot }: Props) {
  const tr = lang === "tr";
  const query = new URLSearchParams({
    profileId: snapshot.id,
    revision: String(snapshot.revision),
  });
  const href = `/api/cv?${query}`;
  if (dirty) {
    return (
      <p role="status">
        {tr
          ? "Özel PDF'yi görüntülemek için önce değişiklikleri kaydedin."
          : "Save your changes to preview or download the private PDF."}
      </p>
    );
  }
  return (
    <div className="grid gap-sm">
      <p className="text-sm text-muted-foreground">
        {tr
          ? "Bu PDF kayıtlı taslağınızı kullanır. Yayındaki CV’niz değişmez."
          : "This PDF uses your saved draft. Your published CV stays the same."}
      </p>
      <div className="flex flex-wrap gap-sm">
        <Button href={`${href}&view=1`} rel="noopener noreferrer" target="_blank" variant="outline">
          {tr ? "Özel PDF’yi önizle" : "Preview private PDF"}
        </Button>
        <Button href={href} rel="noopener noreferrer" target="_blank">
          {tr ? "Özel PDF’yi indir" : "Download private PDF"}
        </Button>
      </div>
    </div>
  );
}
