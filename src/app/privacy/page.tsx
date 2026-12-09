import Link from "next/link";
import { LegalPage, Mail, Section } from "@/components/legal/legal-page";
import { getLegalInfo } from "@/lib/legal";

export const dynamic = "force-dynamic";
export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  const legal = getLegalInfo();
  return (
    <LegalPage title="Privacy Policy" path="/privacy" legal={legal}>
      <Section title="1. Who is responsible">
        <p>
          The controller of the personal data processed through this MailCraft instance is{" "}
          {legal.operatorName}, {legal.address}. Contact: <Mail legal={legal} />.
        </p>
      </Section>

      <Section title="2. Data we process">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Account data:</strong> email address and, if you sign in with an external provider, your name and profile picture.</li>
          <li><strong>Your content:</strong> templates, brand kits (colors, fonts, logo URL, footer) and export history.</li>
          <li><strong>Security data:</strong> your IP address and email address in rate-limiting records, kept for up to 2 days to prevent abuse of sign-in and test emails.</li>
          <li><strong>Technical data:</strong> server logs needed to operate and secure the service.</li>
        </ul>
      </Section>

      <Section title="3. Why we process it">
        <ul className="list-disc space-y-1 pl-5">
          <li>To create and manage your account and let you sign in (performance of the service).</li>
          <li>To store your templates and send test emails to your own address when you ask for it.</li>
          <li>To keep the service secure and prevent abuse (legitimate interest).</li>
        </ul>
        <p>We do not sell your data or use your templates for advertising.</p>
      </Section>

      <Section title="4. Service providers">
        <p>This instance uses the following providers, which process data only on the operator&apos;s behalf:</p>
        <ul className="list-disc space-y-1 pl-5">
          {legal.processors.map((p) => (
            <li key={p.name}><strong>{p.name}:</strong> {p.purpose}.</li>
          ))}
        </ul>
        <p>
          Some providers may process data outside your country. When that happens, appropriate
          safeguards required by applicable law are used.
        </p>
      </Section>

      <Section title="5. How long we keep it">
        <p>
          Account data and content are kept while your account exists. Rate-limiting records are
          deleted after 2 days. When you delete your account or ask us to, your data is removed
          unless the law requires us to keep it.
        </p>
      </Section>

      <Section title="6. Your rights">
        <p>
          Depending on where you live, you may have the right to access, correct, delete or export
          your data, and to object to or restrict its processing. Write to <Mail legal={legal} /> to
          exercise them. You can also complain to your data protection authority.
        </p>
      </Section>

      <Section title="7. Cookies">
        <p>
          See the <Link href="/cookies" className="text-accent hover:underline">Cookie Policy</Link>.
        </p>
      </Section>

      <Section title="8. Changes">
        <p>We may update this policy. The date at the top shows the latest version.</p>
      </Section>
    </LegalPage>
  );
}
