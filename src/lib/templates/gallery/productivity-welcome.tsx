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

const ProductivityWelcome = () => {
  return (
    <Html>
      <Head />
      <Preview>Welcome to WorkCo — the productivity app for busy teams</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/workco-logo.png"
              width="170"
              height="50"
              alt="WorkCo"
            />
          </Section>

          {/* Main Content */}
          <Section style={contentSection}>
            <Text style={greeting}>Hi Sam,</Text>
            <Text style={paragraph}>
              Welcome to WorkCo, the productivity app that helps you and your
              team plan, track and finish work in one place.
            </Text>
            <Text style={paragraph}>
              Here&apos;s what you can do with WorkCo:
            </Text>
            <Text style={listItem}>
              Organize tasks into shared boards and lists
            </Text>
            <Text style={listItem}>
              Set due dates and get reminders before deadlines
            </Text>
            <Text style={listItem}>
              See your team&apos;s progress at a glance
            </Text>
            <Text style={paragraph}>
              Ready to explore? Click the button below to get started with your
              account.
            </Text>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://app.workco.example/dashboard">
              Get started
            </Button>
          </Section>

          <Section style={contentSection}>
            <Text style={paragraph}>
              If you have any questions, feel free to reach out. We&apos;re always
              happy to help.
            </Text>
            <Text style={signOff}>
              Best,
              <br />
              The WorkCo Team
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              WorkCo Productivity, Inc.
            </Text>
            <Text style={footerText}>
              <Link href="https://workco.example" style={footerLink}>
                workco.example
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default ProductivityWelcome;

export const metadata = {
  name: "Productivity Welcome",
  slug: "productivity-welcome",
  description:
    "Simple, centered welcome email with greeting, product overview, and a prominent 'Get started' CTA button.",
  category: "welcome" as const,
  tags: ["welcome", "saas", "simple", "cta"],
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
  maxWidth: "560px",
  margin: "0 auto",
  padding: "20px 0 48px",
};

const logoSection: React.CSSProperties = {
  padding: "24px 0",
};

const contentSection: React.CSSProperties = {
  padding: "0",
};

const greeting: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#1a1a1a",
  fontWeight: 700,
  margin: "0 0 16px",
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#3c4149",
  margin: "0 0 16px",
};

const listItem: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#3c4149",
  margin: "0 0 4px",
  paddingLeft: "16px",
};

const ctaSection: React.CSSProperties = {
  padding: "12px 0 24px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#2563eb",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 600,
  padding: "12px 34px",
  borderRadius: "4px",
  textDecoration: "none",
  display: "inline-block",
};

const signOff: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#3c4149",
  margin: "16px 0 0",
};

const divider: React.CSSProperties = {
  borderColor: "#eaeaea",
  margin: "32px 0",
};

const footerSection: React.CSSProperties = {
  padding: "0",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#b4becc",
  margin: "0",
};

const footerLink: React.CSSProperties = {
  color: "#b4becc",
  textDecoration: "underline",
};
