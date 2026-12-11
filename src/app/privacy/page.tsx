import { legalPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: legalPages.privacy.metaTitle,
  description: legalPages.privacy.description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage kind="privacy" path="/privacy" />;
}
