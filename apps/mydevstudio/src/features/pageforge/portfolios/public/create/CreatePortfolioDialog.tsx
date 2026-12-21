"use client";

import { useRouter } from "next/navigation";
import { type ComponentProps, useState } from "react";

import { SectionCatalog } from "@internal/pageforge/portfolio/section-catalog";
import { CreatePortfolio } from "@internal/pageforge/portfolio/ui";
import { Button } from "@mydevstudio/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@mydevstudio/ui/dialog";

export function CreatePortfolioDialog({
  createAction,
}: {
  createAction: NonNullable<ComponentProps<typeof CreatePortfolio>["createAction"]>;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button type="button">Create a portfolio</Button>
      </DialogTrigger>
      <DialogContent
        bodyClassName="bg-transparent bg-none p-0"
        className="max-h-[min(90dvh,64rem)] w-[calc(100%-1rem)] max-w-5xl overflow-y-auto sm:max-w-5xl"
        description="Set up a private portfolio and explore example sections."
        title="New managed portfolio"
      >
        <div className="grid min-w-0 gap-lg lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <CreatePortfolio
            createAction={createAction}
            onCreated={(id) => {
              setOpen(false);
              router.push(`/studio/portfolios/${id}`);
              router.refresh();
            }}
          />
          <SectionCatalog />
        </div>
      </DialogContent>
    </Dialog>
  );
}
