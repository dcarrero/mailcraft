import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
  Link,
  Preview,
  Heading,
} from "@react-email/components";

const WelcomeMinimal = () => {
  return (
    <Html>
      <Head />
      <Preview>A personal note from our founder — welcome to MailCraft</Preview>
      <Body style={body}>
        <Container style={container}>
          <Section style={content}>
            <Heading style={heading}>Welcome to MailCraft</Heading>

            <Text style={paragraph}>Hi there,</Text>

            <Text style={paragraph}>
              I&apos;m Daniel, the founder of MailCraft. I wanted to personally
              welcome you and share why we built this.
            </Text>

            <Text style={paragraph}>
              For years, building email templates meant wrestling with archaic
              HTML, fighting Outlook rendering bugs, and copying snippets from
              old forum threads. We thought there had to be a better way.
            </Text>

            <Text style={paragraph}>
              MailCraft is our answer: a tool that feels like designing in a
              modern editor but outputs bulletproof email HTML. Whether you
              prefer the visual canvas or writing JSX directly, we&apos;ve got you
              covered.
            </Text>

            <Text style={paragraph}>
              The best place to start is creating your first template. It takes
              about two minutes, and you&apos;ll immediately see how it works.
            </Text>

            <Section style={ctaSection}>
              <Button
                style={ctaButton}
                href="https://app.example.com/templates/new"
              >
                Create your first template
              </Button>
            </Section>

            <Text style={paragraph}>
              If you ever have questions, feedback, or just want to say hi —
              reply to this email. It comes straight to me, and I read every
              single one.
            </Text>

            <Text style={paragraph}>
              Happy building,
            </Text>

            <Hr style={signatureDivider} />

            <Text style={signatureName}>Daniel</Text>
            <Text style={signatureRole}>
              Founder, MailCraft
            </Text>
            <Link href="https://example.com" style={signatureLink}>
              example.com
            </Link>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              You&apos;re receiving this because you signed up for MailCraft.
            </Text>
            <Text style={footerText}>
              <Link href="https://app.example.com/settings" style={footerLink}>
                Manage preferences
              </Link>
              {" · "}
              <Link href="https://example.com/privacy" style={footerLink}>
                Privacy policy
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default WelcomeMinimal;

export const metadata = {
  name: "Minimal Welcome",
  slug: "welcome-minimal",
  description:
    "Simple, text-focused welcome email with a personal founder tone and a single call-to-action.",
  category: "welcome",
  tags: ["welcome", "minimal", "personal", "founder"],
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

const content: React.CSSProperties = {
  padding: "40px 40px 24px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "32px",
  margin: "0 0 32px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "28px",
  color: "#1A1A1A",
  margin: "0 0 16px",
};

const ctaSection: React.CSSProperties = {
  padding: "8px 0 16px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#E85D3A",
  color: "#FFFFFF",
  fontSize: "15px",
  fontWeight: 700,
  padding: "12px 28px",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
};

const signatureDivider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "24px 0 16px",
  width: "40px",
  borderWidth: "1px 0 0 0",
  borderStyle: "solid",
};

const signatureName: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 2px",
  lineHeight: "24px",
};

const signatureRole: React.CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  margin: "0 0 4px",
  lineHeight: "20px",
};

const signatureLink: React.CSSProperties = {
  fontSize: "14px",
  color: "#E85D3A",
  textDecoration: "none",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const footerSection: React.CSSProperties = {
  padding: "20px 40px 28px",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#6B7280",
  margin: "0 0 4px",
  textAlign: "center" as const,
};

const footerLink: React.CSSProperties = {
  color: "#6B7280",
  textDecoration: "underline",
};
