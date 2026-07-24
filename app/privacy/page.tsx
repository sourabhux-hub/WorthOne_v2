import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — Worth One Plan",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="July 2026">
      <p>
        This is a placeholder privacy policy for the Worth One Plan founding-access
        page. During early access, the only information we collect is what you
        choose to share when requesting access &mdash; your email address and,
        optionally, your firm name.
      </p>
      <p>
        We use that information solely to contact you about Worth One Plan and your
        place in the founding group. We do not sell it, and we do not share it
        with third parties beyond the tools we use to manage the waitlist.
      </p>
      <p>
        For questions about your data, or to be removed from the list, contact{" "}
        <a href="mailto:hello@worthadvisors.com" className="text-gold underline underline-offset-4">
          hello@worthadvisors.com
        </a>
        . Worth One Plan is a product of Worth Advisors.
      </p>
    </LegalPage>
  );
}
