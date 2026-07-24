import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use — Worth One Plan",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="July 2026">
      <p>
        This is a placeholder terms-of-use page for the Worth One Plan founding-access
        site. By requesting early access, you agree that Worth Advisors may
        contact you about the Worth One Plan product and your participation in the
        founding group.
      </p>
      <p>
        Worth One Plan is in active development. Features, availability, and timelines
        described on this site are indicative and may change as we build the
        product with our founding advisors.
      </p>
      <p>
        Full terms will be provided before any commercial release. Worth One Plan is a
        product of Worth Advisors.
      </p>
    </LegalPage>
  );
}
