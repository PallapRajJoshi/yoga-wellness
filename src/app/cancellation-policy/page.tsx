import { legalPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: legalPages.cancellation.metaTitle,
  description: legalPages.cancellation.description,
  path: "/cancellation-policy",
});

export default function CancellationPage() {
  return <LegalPage kind="cancellation" path="/cancellation-policy" />;
}
