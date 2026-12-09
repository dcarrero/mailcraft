import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Img,
  Hr,
  Link,
  Preview,
} from "@react-email/components";

const PaymentsWelcome = () => {
  return (
    <Html>
      <Head />
      <Preview>You&apos;re now ready to make live transactions with PayCo!</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/payco-logo.png"
              width="101"
              height="42"
              alt="PayCo"
            />
          </Section>

          <Hr style={divider} />

          {/* Main Content */}
          <Section style={contentSection}>
            <Text style={paragraph}>
              Thanks for submitting your account information. You&apos;re now ready to
              make live transactions with PayCo!
            </Text>
            <Text style={paragraph}>
              You can view your payments and a variety of other information about
              your account right from your dashboard.
            </Text>

            <Button
              style={ctaButton}
              href="https://dashboard.payco.example/login"
            >
              View your PayCo Dashboard
            </Button>

            <Text style={paragraph}>
              If you haven&apos;t finished your integration, you might find our{" "}
              <Link href="https://payco.example/docs" style={inlineLink}>
                docs
              </Link>{" "}
              handy.
            </Text>
            <Text style={paragraph}>
              Once you&apos;re ready to start accepting payments, you&apos;ll just need to
              use your live{" "}
              <Link
                href="https://dashboard.payco.example/account/apikeys"
                style={inlineLink}
              >
                API keys
              </Link>{" "}
              instead of your test API keys. Your account can also accept
              payments in over 135 currencies, allowing you to serve customers
              all around the globe.
            </Text>
            <Text style={paragraph}>
              Finally, we&apos;ve put together a{" "}
              <Link href="https://payco.example/docs/checklist" style={inlineLink}>
                quick checklist
              </Link>{" "}
              to ensure your account is set up correctly and you&apos;re ready to go
              live.
            </Text>
            <Text style={paragraph}>
              If you have any questions, please don&apos;t hesitate to reach out to
              our{" "}
              <Link href="https://support.payco.example" style={inlineLink}>
                support team
              </Link>
              . We&apos;re here to help!
            </Text>
            <Text style={signOff}>— The PayCo team</Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              PayCo Payments Company, 123 Example Street, Anytown, CA 90000
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default PaymentsWelcome;

export const metadata = {
  name: "Payments Welcome",
  slug: "payments-welcome",
  description:
    "Clean welcome email from a fictional payments company (PayCo) confirming account approval with links to dashboard, docs, API keys, and support.",
  category: "welcome" as const,
  tags: ["welcome", "saas", "payments", "onboarding"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "580px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "5px",
  overflow: "hidden",
  padding: "20px 0",
};

const logoSection: React.CSSProperties = {
  padding: "20px 48px",
};

const divider: React.CSSProperties = {
  borderColor: "#e6ebf1",
  margin: "0 48px",
};

const contentSection: React.CSSProperties = {
  padding: "24px 48px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#525f7f",
  margin: "0 0 16px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#0f766e",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 700,
  padding: "12px 24px",
  borderRadius: "5px",
  textDecoration: "none",
  display: "inline-block",
  margin: "16px 0 24px",
};

const inlineLink: React.CSSProperties = {
  color: "#0f766e",
  textDecoration: "none",
};

const signOff: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#525f7f",
  margin: "24px 0 0",
};

const footerSection: React.CSSProperties = {
  padding: "20px 48px",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "16px",
  color: "#8898aa",
  margin: "0",
};
