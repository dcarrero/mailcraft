import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Img,
  Link,
  Preview,
  Heading,
} from "@react-email/components";

const NotesMagicLink = () => {
  return (
    <Html>
      <Head />
      <Preview>Log in to NoteCo</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Heading */}
          <Section style={headingSection}>
            <Heading style={heading}>Login</Heading>
          </Section>

          {/* Magic Link */}
          <Section style={linkSection}>
            <Link href="https://app.noteco.example/login?token=abc123" style={magicLink}>
              Click here to log in with this magic link
            </Link>
          </Section>

          {/* Info Text */}
          <Section style={infoSection}>
            <Text style={paragraph}>
              Or, copy and paste this temporary login code:
            </Text>
          </Section>

          {/* Login Code Block */}
          <Section style={codeBlockSection}>
            <Text style={codeBlock}>sparo-ndigo-amurt-secan</Text>
          </Section>

          {/* Hint */}
          <Section style={hintSection}>
            <Text style={hintText}>
              If you didn&apos;t try to log in, you can safely ignore this email.
            </Text>
          </Section>

          {/* Password Hint */}
          <Section style={passwordHintSection}>
            <Text style={passwordHintText}>
              <strong>Hint:</strong> You can set a permanent password in Settings
              &amp; Members &rarr; My Account.
            </Text>
          </Section>

          {/* Logo Footer */}
          <Section style={footerSection}>
            <Img
              src="/gallery/noteco-logo.png"
              width="32"
              height="32"
              alt="NoteCo"
              style={footerLogo}
            />
            <Text style={footerText}>
              <Link href="https://noteco.example" style={footerLink}>
                NoteCo
              </Link>{" "}
              — the simple workspace for your notes, docs and to-do lists.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default NotesMagicLink;

export const metadata = {
  name: "Notes Magic Link",
  slug: "notes-magic-link",
  description:
    "Magic link login email with a clickable link, a temporary login code displayed in a code block, and a hint about setting a permanent password.",
  category: "transactional" as const,
  tags: ["transactional", "login", "magic-link", "notes"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "480px",
  margin: "0 auto",
  padding: "40px 0 48px",
};

const headingSection: React.CSSProperties = {
  padding: "0 0 24px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1f1f1f",
  lineHeight: "32px",
  margin: "0",
};

const linkSection: React.CSSProperties = {
  padding: "0 0 24px",
};

const magicLink: React.CSSProperties = {
  color: "#2271b1",
  fontSize: "14px",
  lineHeight: "24px",
  textDecoration: "underline",
};

const infoSection: React.CSSProperties = {
  padding: "0",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#37352f",
  margin: "0 0 12px",
};

const codeBlockSection: React.CSSProperties = {
  padding: "0 0 24px",
};

const codeBlock: React.CSSProperties = {
  fontSize: "14px",
  fontFamily: "'SFMono-Regular', Menlo, Consolas, 'PT Mono', 'Liberation Mono', Courier, monospace",
  lineHeight: "24px",
  color: "#eb5757",
  backgroundColor: "#f7f6f3",
  padding: "12px 20px",
  borderRadius: "3px",
  margin: "0",
  display: "inline-block",
  letterSpacing: "1px",
};

const hintSection: React.CSSProperties = {
  padding: "0 0 16px",
};

const hintText: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#787774",
  margin: "0",
};

const passwordHintSection: React.CSSProperties = {
  padding: "0 0 32px",
};

const passwordHintText: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#787774",
  margin: "0",
};

const footerSection: React.CSSProperties = {
  padding: "24px 0 0",
  borderTop: "1px solid #e8e8e8",
};

const footerLogo: React.CSSProperties = {
  display: "block",
  marginBottom: "12px",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#b4becc",
  margin: "0",
};

const footerLink: React.CSSProperties = {
  color: "#37352f",
  textDecoration: "none",
  fontWeight: 600,
};
