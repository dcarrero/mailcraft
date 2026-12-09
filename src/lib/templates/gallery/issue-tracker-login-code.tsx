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
  Heading,
} from "@react-email/components";

const IssueTrackerLoginCode = () => {
  return (
    <Html>
      <Head />
      <Preview>Your login code for TrackCo</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/trackco-logo.png"
              width="42"
              height="42"
              alt="TrackCo"
              style={logoImage}
            />
          </Section>

          {/* Heading */}
          <Section style={headingSection}>
            <Heading style={heading}>Your login code for TrackCo</Heading>
          </Section>

          {/* Login Code */}
          <Section style={codeSection}>
            <Text style={codeText}>tt226-5398x</Text>
          </Section>

          {/* Description */}
          <Section style={descriptionSection}>
            <Text style={paragraph}>
              This code will only be valid for the next 5 minutes. If the code
              does not work, you can use this login button instead:
            </Text>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://app.trackco.example/login">
              Login to TrackCo
            </Button>
          </Section>

          {/* Hint */}
          <Section style={hintSection}>
            <Text style={hintText}>
              If you didn&apos;t try to log in, you can safely ignore this email.
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              <Link href="https://trackco.example" style={footerLink}>
                TrackCo
              </Link>{" "}
              — Plan, track and ship your projects
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default IssueTrackerLoginCode;

export const metadata = {
  name: "Issue Tracker Login Code",
  slug: "issue-tracker-login-code",
  description:
    "Login code verification email with a prominent monospace code display, 5-minute expiry, and fallback login button.",
  category: "transactional" as const,
  tags: ["transactional", "login", "code", "verification"],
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
  padding: "20px 0 48px",
};

const logoSection: React.CSSProperties = {
  padding: "32px 0 24px",
};

const logoImage: React.CSSProperties = {
  borderRadius: "10px",
  display: "block",
};

const headingSection: React.CSSProperties = {
  padding: "0 0 16px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1d1c1d",
  lineHeight: "32px",
  margin: "0",
};

const codeSection: React.CSSProperties = {
  padding: "16px 0",
  textAlign: "center" as const,
  backgroundColor: "#f4f4f4",
  borderRadius: "4px",
  margin: "0 0 24px",
};

const codeText: React.CSSProperties = {
  fontSize: "30px",
  fontWeight: 700,
  fontFamily: "'Roboto Mono', 'SF Mono', 'Fira Code', Menlo, monospace",
  color: "#1d1c1d",
  letterSpacing: "6px",
  margin: "0",
  textAlign: "center" as const,
};

const descriptionSection: React.CSSProperties = {
  padding: "0",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#484848",
  margin: "0 0 24px",
};

const ctaSection: React.CSSProperties = {
  padding: "0 0 32px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#111827",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: 600,
  padding: "10px 20px",
  borderRadius: "4px",
  textDecoration: "none",
  display: "inline-block",
};

const hintSection: React.CSSProperties = {
  padding: "0 0 32px",
};

const hintText: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#898989",
  margin: "0",
};

const footerSection: React.CSSProperties = {
  padding: "0",
  borderTop: "1px solid #e8e8e8",
  paddingTop: "20px",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#b4becc",
  margin: "0",
};

const footerLink: React.CSSProperties = {
  color: "#b45309",
  textDecoration: "none",
};
