import { legalPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: legalPages.terms.metaTitle,
  description: legalPages.terms.description,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage kind="terms" path="/terms" />;
}
