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

const OnboardingSteps = () => {
  return (
    <Html>
      <Head />
      <Preview>3 quick steps to get the most out of MailCraft</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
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
            <Heading style={heading}>Let&apos;s get you started</Heading>
            <Text style={paragraph}>
              You&apos;re just three steps away from creating professional email
              templates. Here&apos;s what to do next.
            </Text>
          </Section>

          {/* Step 1 */}
          <Section style={stepSection}>
            <Row>
              <Column style={stepNumberColumn}>
                <div style={stepCircle}>
                  <Text style={stepNumber}>1</Text>
                </div>
              </Column>
              <Column style={stepContentColumn}>
                <Text style={stepTitle}>Create your first template</Text>
                <Text style={stepDescription}>
                  Head to your dashboard and click &quot;New Template.&quot; Choose from
                  the gallery or start from scratch — the visual editor makes it
                  easy to get a great result in minutes.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={stepDivider} />

          {/* Step 2 */}
          <Section style={stepSection}>
            <Row>
              <Column style={stepNumberColumn}>
                <div style={stepCircle}>
                  <Text style={stepNumber}>2</Text>
                </div>
              </Column>
              <Column style={stepContentColumn}>
                <Text style={stepTitle}>Customize your brand</Text>
                <Text style={stepDescription}>
                  Set up your brand kit with your logo, colors, and fonts. Once
                  saved, every new template will automatically use your brand
                  settings — keeping everything consistent.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={stepDivider} />

          {/* Step 3 */}
          <Section style={stepSection}>
            <Row>
              <Column style={stepNumberColumn}>
                <div style={stepCircle}>
                  <Text style={stepNumber}>3</Text>
                </div>
              </Column>
              <Column style={stepContentColumn}>
                <Text style={stepTitle}>Export or integrate</Text>
                <Text style={stepDescription}>
                  When you&apos;re happy with your template, export the HTML with one
                  click. Pro users can connect directly with Sendgrid, Mailgun,
                  or Resend for seamless sending.
                </Text>
              </Column>
            </Row>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button
              style={ctaButton}
              href="https://app.example.com/dashboard"
            >
              Open your dashboard
            </Button>
          </Section>

          {/* Tip box */}
          <Section style={tipSection}>
            <div style={tipBox}>
              <Text style={tipLabel}>💡 Pro tip</Text>
              <Text style={tipText}>
                Use the code editor to fine-tune your template with JSX. You can
                switch between visual and code mode at any time — changes sync
                automatically.
              </Text>
            </div>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Questions? Reply to this email or visit our{" "}
              <Link href="https://example.com/docs" style={footerLink}>
                documentation
              </Link>
              .
            </Text>
            <Text style={footerMuted}>
              © 2026 MailCraft. All rights reserved.
            </Text>
            <Text style={footerMuted}>
              <Link
                href="https://app.example.com/settings/notifications"
                style={footerMutedLink}
              >
                Unsubscribe
              </Link>
              {" · "}
              <Link
                href="https://example.com/privacy"
                style={footerMutedLink}
              >
                Privacy policy
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OnboardingSteps;

export const metadata = {
  name: "Onboarding Steps",
  slug: "onboarding-steps",
  description:
    "Onboarding email with three numbered steps guiding new users through setup and first actions.",
  category: "welcome",
  tags: ["welcome", "onboarding", "steps", "getting-started"],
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

const headerSection: React.CSSProperties = {
  padding: "32px 40px 0",
};

const logo: React.CSSProperties = {
  display: "block",
};

const heroSection: React.CSSProperties = {
  padding: "32px 40px 24px",
};

const heading: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "36px",
  margin: "0 0 12px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
};

const stepSection: React.CSSProperties = {
  padding: "8px 40px",
};

const stepNumberColumn: React.CSSProperties = {
  width: "52px",
  verticalAlign: "top",
  paddingTop: "2px",
};

const stepCircle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "20px",
  backgroundColor: "#E85D3A",
  textAlign: "center" as const,
  lineHeight: "40px",
};

const stepNumber: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#FFFFFF",
  margin: "0",
  lineHeight: "40px",
};

const stepContentColumn: React.CSSProperties = {
  paddingLeft: "8px",
  verticalAlign: "top",
};

const stepTitle: React.CSSProperties = {
  fontSize: "17px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 6px",
  lineHeight: "24px",
};

const stepDescription: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const stepDivider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "12px 40px 12px 100px",
};

const ctaSection: React.CSSProperties = {
  padding: "24px 40px 16px",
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

const tipSection: React.CSSProperties = {
  padding: "0 40px 24px",
};

const tipBox: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  border: "1px solid #E5E5E3",
  borderRadius: "6px",
  padding: "16px 20px",
};

const tipLabel: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "0 0 4px",
  lineHeight: "18px",
};

const tipText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const footerSection: React.CSSProperties = {
  padding: "24px 40px 32px",
  textAlign: "center" as const,
};

const footerText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0 0 12px",
};

const footerLink: React.CSSProperties = {
  color: "#E85D3A",
  textDecoration: "underline",
};

const footerMuted: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#6B7280",
  margin: "0 0 4px",
};

const footerMutedLink: React.CSSProperties = {
  color: "#6B7280",
  textDecoration: "underline",
};
