import { LegalPage, Mail, Section } from "@/components/legal/legal-page";
import { getLegalInfo } from "@/lib/legal";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cookie Policy" };

export default function CookiePolicyPage() {
  const legal = getLegalInfo();
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);
  return (
    <LegalPage title="Cookie Policy" path="/cookies" legal={legal}>
      <Section title="1. What are cookies">
        <p>
          Cookies are small text files a website stores in your browser. MailCraft only uses the
          cookies strictly needed for signing in.
        </p>
      </Section>

      <Section title="2. Cookies we use">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>authjs.session-token</strong> (or <code>__Secure-authjs.session-token</code>): keeps you signed in. Expires after 30 days or when you sign out.</li>
          <li><strong>authjs.csrf-token</strong> (or <code>__Host-authjs.csrf-token</code>): protects sign-in forms against cross-site request forgery. Session cookie.</li>
          <li><strong>authjs.callback-url</strong>: remembers where to take you after signing in. Session cookie.</li>
        </ul>
        <p>These cookies are strictly necessary, so they do not require consent.</p>
      </Section>

      <Section title="3. Analytics">
        {analytics ? (
          <p>
            This instance uses Google Analytics configured without cookies or local storage
            (<code>client_storage: none</code>) and with anonymized IP addresses, to get aggregated
            usage statistics.
          </p>
        ) : (
          <p>This instance does not use analytics.</p>
        )}
      </Section>

      <Section title="4. Managing cookies">
        <p>
          You can delete or block cookies in your browser settings. If you block the cookies
          above, you will not be able to sign in.
        </p>
      </Section>

      <Section title="5. Contact">
        <p>Questions about this policy: <Mail legal={legal} />.</p>
      </Section>
    </LegalPage>
  );
}
