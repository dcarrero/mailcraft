import Link from "next/link";
import { LegalPage, Mail, Section } from "@/components/legal/legal-page";
import { getLegalInfo } from "@/lib/legal";
import { PLAN_LIMITS } from "@/lib/plans";
import { REPO_URL } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  const legal = getLegalInfo();
  return (
    <LegalPage title="Terms of Service" path="/terms" legal={legal}>
      <Section title="1. About these terms">
        <p>
          These terms govern the use of this MailCraft instance, operated by {legal.operatorName}{" "}
          (&quot;we&quot;). By creating an account or using the service you accept them.
        </p>
        <p>
          The MailCraft software is open source under the AGPL-3.0 and its code is available at{" "}
          <a href={REPO_URL} className="text-accent hover:underline">{REPO_URL.replace("https://", "")}</a>.
          These terms cover this hosted service, not your rights under that license.
        </p>
      </Section>

      <Section title="2. Your account">
        <p>
          You need a valid email address to sign in. You are responsible for activity under your
          account and for keeping access to your email secure.
        </p>
      </Section>

      <Section title="3. Plans and limits">
        <p>
          The free plan allows up to {PLAN_LIMITS.FREE.templates} templates and adds a small
          &quot;Powered by MailCraft&quot; badge to exported emails. Sign-in links and test emails are
          rate limited to protect the service.
        </p>
      </Section>

      <Section title="4. Acceptable use">
        <p>You agree not to use the service to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Send spam or design emails intended for fraud, phishing, impersonation or deception.</li>
          <li>Distribute malware, illegal content, or content that infringes third-party rights.</li>
          <li>Attempt to disrupt the service, bypass its limits or security measures, or access other users&apos; data.</li>
        </ul>
        <p>We may suspend accounts that break these rules.</p>
      </Section>

      <Section title="5. Your content">
        <p>
          You keep ownership of your templates and content. You give us only the permission needed
          to store, render and export them for you. You are responsible for having the rights to
          the images, text and marks you use.
        </p>
      </Section>

      <Section title="6. Availability and warranty">
        <p>
          The service is provided &quot;as is&quot; and &quot;as available&quot;. We do not guarantee
          that it will be uninterrupted or error-free, or that exported emails will look the same in
          every email client. Keep your own copies of important templates.
        </p>
      </Section>

      <Section title="7. Liability">
        <p>
          To the extent allowed by law, we are not liable for indirect damages, loss of data or loss
          of profits arising from the use of the service.
        </p>
      </Section>

      <Section title="8. Ending the service">
        <p>
          You can stop using the service at any time and ask us to delete your account. We may end
          or change the service with reasonable notice.
        </p>
      </Section>

      <Section title="9. Privacy">
        <p>
          See the <Link href="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="10. Changes and applicable law">
        <p>
          We may update these terms; the date at the top shows the latest version. These terms are
          governed by the law of {legal.jurisdiction}, without prejudice to mandatory consumer
          protection rules. Contact: <Mail legal={legal} />.
        </p>
      </Section>
    </LegalPage>
  );
}
