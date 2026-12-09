import Link from "next/link";
import { LegalPage, Mail, Section } from "@/components/legal/legal-page";
import { getLegalInfo } from "@/lib/legal";
import { REPO_URL } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { title: "Legal Notice" };

export default function LegalNoticePage() {
  const legal = getLegalInfo();
  return (
    <LegalPage title="Legal Notice" path="/legal" legal={legal}>
      <Section title="1. Operator">
        <p>This instance of MailCraft is operated by:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Operator:</strong> {legal.operatorName}</li>
          <li><strong>Address:</strong> {legal.address}</li>
          {legal.taxId && <li><strong>Tax ID:</strong> {legal.taxId}</li>}
          {legal.registry && <li><strong>Registry details:</strong> {legal.registry}</li>}
          <li><strong>Contact:</strong> <Mail legal={legal} /></li>
        </ul>
      </Section>

      <Section title="2. Purpose">
        <p>
          MailCraft is a web application for creating, editing and exporting email templates.
          This website gives access to user accounts, the template editor, a template gallery
          and related information.
        </p>
      </Section>

      <Section title="3. Software and intellectual property">
        <p>
          MailCraft is free software released under the{" "}
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" className="text-accent hover:underline">GNU Affero General Public License v3.0</a>.
          Its source code is available at{" "}
          <a href={REPO_URL} className="text-accent hover:underline">{REPO_URL.replace("https://", "")}</a>.
        </p>
        <p>
          Users keep full ownership of the templates and content they create. Third-party names
          or marks that may appear in user content belong to their respective owners.
        </p>
      </Section>

      <Section title="4. Use of the website">
        <p>
          By using this website you agree to use it lawfully and in accordance with the{" "}
          <Link href="/terms" className="text-accent hover:underline">Terms of Service</Link>.
        </p>
      </Section>

      <Section title="5. Liability">
        <p>
          The operator makes reasonable efforts to keep the service available and its information
          accurate, but does not guarantee the absence of errors or interruptions. The service is
          provided &quot;as is&quot;, within the limits allowed by applicable law.
        </p>
      </Section>

      <Section title="6. Personal data">
        <p>
          How personal data is handled is described in the{" "}
          <Link href="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="7. External links">
        <p>
          This website may link to third-party sites. The operator is not responsible for their
          content or practices.
        </p>
      </Section>

      <Section title="8. Applicable law">
        <p>
          This notice is governed by the law of {legal.jurisdiction}, without prejudice to any
          mandatory consumer protection rules that may apply.
        </p>
      </Section>
    </LegalPage>
  );
}
