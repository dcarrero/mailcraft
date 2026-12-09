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
  Row,
  Column,
} from "@react-email/components";

const TransactionalEmailConfirm = () => {
  return (
    <Html>
      <Head />
      <Preview>Please confirm your email address to get started</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Heading style={heading}>Confirm your email address</Heading>
            <Text style={paragraph}>
              Thanks for signing up! We just need to verify that{" "}
              <span style={emailHighlight}>jane@example.com</span> belongs to
              you. Click the button below to confirm your email address and
              activate your account.
            </Text>
          </Section>

          {/* Verification Icon + Message */}
          <Section style={verifySection}>
            <Row>
              <Column style={{ textAlign: "center" as const }}>
                <div style={iconCircle}>
                  <Text style={iconText}>✉️</Text>
                </div>
              </Column>
            </Row>
            <Text style={verifyMessage}>
              One click and you&apos;re all set. This helps us keep your account
              secure and ensure you receive important updates.
            </Text>
          </Section>

          {/* CTA Button */}
          <Section style={ctaSection}>
            <Button
              style={ctaButton}
              href="https://app.example.com/verify-email?token=xyz789"
            >
              Confirm email address
            </Button>
          </Section>

          {/* Expiration Notice */}
          <Section style={expirationSection}>
            <Text style={expirationText}>
              This verification link will expire in{" "}
              <span style={expirationBold}>24 hours</span>. If it expires,
              you can request a new one from your account settings.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Fallback Link */}
          <Section style={fallbackSection}>
            <Text style={fallbackLabel}>
              If the button above doesn&apos;t work, copy and paste this link into
              your browser:
            </Text>
            <Text style={fallbackUrl}>
              https://app.example.com/verify-email?token=xyz789
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Help Section */}
          <Section style={helpSection}>
            <Heading as="h2" style={subheading}>
              Need help?
            </Heading>
            <Text style={paragraph}>
              If you didn&apos;t create an account with MailCraft, you can safely
              ignore this email and no account will be created. If you have any
              questions, contact our support team at{" "}
              <Link
                href="mailto:support@example.com"
                style={inlineLink}
              >
                support@example.com
              </Link>
              .
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              You&apos;re receiving this email because someone signed up for a{" "}
              <Link href="https://example.com" style={footerLink}>
                MailCraft
              </Link>{" "}
              account with this email address.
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

export default TransactionalEmailConfirm;

export const metadata = {
  name: "Email Verification",
  slug: "transactional-email-confirm",
  description:
    "Email verification template with confirmation button, 24-hour expiration notice, and fallback link.",
  category: "transactional",
  tags: ["transactional", "verification", "email", "confirm", "onboarding"],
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
  margin: "0 0 12px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
};

const emailHighlight: React.CSSProperties = {
  fontWeight: 700,
  color: "#1A1A1A",
};

const verifySection: React.CSSProperties = {
  padding: "16px 40px",
  textAlign: "center" as const,
};

const iconCircle: React.CSSProperties = {
  width: "64px",
  height: "64px",
  borderRadius: "32px",
  backgroundColor: "#FEF0EC",
  textAlign: "center" as const,
  lineHeight: "64px",
  margin: "0 auto 16px",
  display: "inline-block",
};

const iconText: React.CSSProperties = {
  fontSize: "28px",
  margin: "0",
  lineHeight: "64px",
};

const verifyMessage: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "center" as const,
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

const expirationSection: React.CSSProperties = {
  padding: "0 40px 24px",
  textAlign: "center" as const,
};

const expirationText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#6B7280",
  margin: "0",
};

const expirationBold: React.CSSProperties = {
  fontWeight: 700,
  color: "#1A1A1A",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const fallbackSection: React.CSSProperties = {
  padding: "24px 40px",
};

const fallbackLabel: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "0 0 8px",
};

const fallbackUrl: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#E85D3A",
  margin: "0",
  wordBreak: "break-all" as const,
};

const helpSection: React.CSSProperties = {
  padding: "24px 40px",
};

const inlineLink: React.CSSProperties = {
  color: "#E85D3A",
  textDecoration: "underline",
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
