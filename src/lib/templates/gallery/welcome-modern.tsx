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
  Heading,
  Row,
  Column,
} from "@react-email/components";

const WelcomeModern = () => {
  return (
    <Html>
      <Head />
      <Preview>Welcome to MailCraft — let&apos;s build something great together</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="https://via.placeholder.com/140x40/E85D3A/FFFFFF?text=MailCraft"
              width="140"
              height="40"
              alt="MailCraft"
              style={logo}
            />
          </Section>

          {/* Hero */}
          <Section style={heroSection}>
            <Heading style={heading}>Welcome aboard!</Heading>
            <Text style={paragraph}>
              We&apos;re thrilled to have you here. MailCraft gives you everything you
              need to create beautiful, responsive email templates — no design
              skills required.
            </Text>
          </Section>

          {/* Features */}
          <Section style={featuresSection}>
            <Heading as="h2" style={subheading}>
              Here&apos;s what you can do
            </Heading>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>🎨</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>Visual Editor</Text>
                <Text style={featureDescription}>
                  Drag, drop, and customize. Build stunning emails with our
                  intuitive visual editor — what you see is what your audience
                  gets.
                </Text>
              </Column>
            </Row>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>⚡</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>Code Mode</Text>
                <Text style={featureDescription}>
                  Prefer code? Switch to our Monaco-powered JSX editor with
                  real-time preview and full React Email support.
                </Text>
              </Column>
            </Row>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>📤</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>One-Click Export</Text>
                <Text style={featureDescription}>
                  Export production-ready HTML that renders perfectly across
                  every email client — from Gmail to Outlook.
                </Text>
              </Column>
            </Row>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://app.example.com/dashboard">
              Go to your dashboard
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Need help getting started?{" "}
              <Link href="https://example.com/docs" style={footerLink}>
                Check our docs
              </Link>{" "}
              or{" "}
              <Link href="mailto:support@example.com" style={footerLink}>
                reach out to support
              </Link>
              .
            </Text>
            <Text style={footerMuted}>
              © 2026 MailCraft. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default WelcomeModern;

export const metadata = {
  name: "Modern Welcome",
  slug: "welcome-modern",
  description:
    "Clean, modern welcome email with logo, feature highlights, and a bold call-to-action button.",
  category: "welcome",
  tags: ["welcome", "onboarding", "modern", "features"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  fontFamily: "Arial, sans-serif",
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#FFFFFF",
  borderRadius: "8px",
  overflow: "hidden",
  border: "1px solid #E5E5E3",
};

const logoSection: React.CSSProperties = {
  padding: "32px 40px 0",
};

const logo: React.CSSProperties = {
  display: "block",
};

const heroSection: React.CSSProperties = {
  padding: "32px 40px 16px",
};

const heading: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "36px",
  margin: "0 0 16px",
};

const subheading: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "24px",
  margin: "0 0 24px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
};

const featuresSection: React.CSSProperties = {
  padding: "16px 40px 8px",
};

const featureRow: React.CSSProperties = {
  marginBottom: "20px",
};

const iconColumn: React.CSSProperties = {
  width: "48px",
  verticalAlign: "top",
};

const iconCircle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "20px",
  backgroundColor: "#FEF0EC",
  textAlign: "center" as const,
  lineHeight: "40px",
};

const iconText: React.CSSProperties = {
  fontSize: "18px",
  margin: "0",
  lineHeight: "40px",
};

const featureContent: React.CSSProperties = {
  paddingLeft: "12px",
  verticalAlign: "top",
};

const featureTitle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 4px",
  lineHeight: "20px",
};

const featureDescription: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const ctaSection: React.CSSProperties = {
  padding: "16px 40px 32px",
  textAlign: "center" as const,
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#E85D3A",
  color: "#FFFFFF",
  fontSize: "16px",
  fontWeight: 700,
  padding: "14px 32px",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const footerSection: React.CSSProperties = {
  padding: "24px 40px 32px",
};

const footerText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0 0 8px",
};

const footerLink: React.CSSProperties = {
  color: "#E85D3A",
  textDecoration: "underline",
};

const footerMuted: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#6B7280",
  margin: "0",
};
