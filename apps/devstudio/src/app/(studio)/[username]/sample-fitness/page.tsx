import { PageHeading } from "@mystudio/ui/page-heading";
import { PageMain } from "@mystudio/ui/page-shell";

// Placeholder for the new routing. Replace with the feature when it is built.
const intro = {
  heading: { description: "This page is coming soon.", level: 1, title: "Sample Fitness app page" },
  role: "app-page",
} as const;

export default function Page() {
  return (
    <PageMain width="md">
      <PageHeading {...intro} />
    </PageMain>
  );
}
