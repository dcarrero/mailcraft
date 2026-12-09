import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Img,
  Link,
  Preview,
} from "@react-email/components";

const CodeHostAccessToken = () => {
  return (
    <Html>
      <Head />
      <Preview>
        A fine-grained personal access token has been added to your account
      </Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/codehost-logo.png"
              width="32"
              height="32"
              alt="CodeHost"
            />
          </Section>

          {/* Large intro text */}
          <Text style={introText}>
            @samrivera, a personal access token was created on your account.
          </Text>

          {/* Bordered content section */}
          <Section style={borderedSection}>
            <Text style={greeting}>Hey samrivera!</Text>
            <Text style={paragraph}>
              A fine-grained personal access token (<strong>deploy-bot</strong>) was
              recently added to your account.
            </Text>
            <Section style={buttonSection}>
              <Button
                style={ctaButton}
                href="https://codehost.example/settings/tokens"
              >
                View your token
              </Button>
            </Section>
          </Section>

          {/* Support links */}
          <Section style={linksSection}>
            <Text style={linksText}>
              <Link
                href="https://codehost.example/settings/security-log"
                style={inlineLink}
              >
                Your security audit log
              </Link>
              {" · "}
              <Link
                href="https://support.codehost.example"
                style={inlineLink}
              >
                Contact support
              </Link>
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              CodeHost, Inc. · 123 Example Street · Anytown, CA
              90000
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default CodeHostAccessToken;

export const metadata = {
  name: "Code Host Access Token",
  slug: "code-host-access-token",
  description:
    "Security notification email from a fictional code hosting platform about personal access token creation, with bordered content section and action button.",
  category: "notification" as const,
  tags: ["notification", "security", "token", "developer"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "480px",
  margin: "0 auto",
  padding: "20px 0 48px",
};

const logoSection: React.CSSProperties = {
  padding: "20px 0",
  textAlign: "center" as const,
};

const introText: React.CSSProperties = {
  fontSize: "24px",
  lineHeight: "32px",
  color: "#24292e",
  fontWeight: 400,
  margin: "0 0 24px",
  textAlign: "center" as const,
};

const borderedSection: React.CSSProperties = {
  border: "1px solid #dedede",
  borderRadius: "6px",
  padding: "24px",
  margin: "0 0 24px",
};

const greeting: React.CSSProperties = {
  fontSize: "20px",
  lineHeight: "28px",
  color: "#24292e",
  fontWeight: 600,
  margin: "0 0 12px",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#24292e",
  margin: "0 0 20px",
};

const buttonSection: React.CSSProperties = {
  textAlign: "center" as const,
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#2563eb",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: 600,
  padding: "10px 20px",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
};

const linksSection: React.CSSProperties = {
  padding: "0 0 24px",
  textAlign: "center" as const,
};

const linksText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#0366d6",
  margin: "0",
};

const inlineLink: React.CSSProperties = {
  color: "#0366d6",
  textDecoration: "none",
};

const footerSection: React.CSSProperties = {
  padding: "0",
  textAlign: "center" as const,
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#6a737d",
  margin: "0",
};
