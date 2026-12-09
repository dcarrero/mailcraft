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

const TransactionalPasswordReset = () => {
  return (
    <Html>
      <Head />
      <Preview>Reset your password — this link expires in 1 hour</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Heading style={heading}>Reset your password</Heading>
            <Text style={paragraph}>
              We received a request to reset the password for the account
              associated with this email address. If you made this request,
              click the button below.
            </Text>
          </Section>

          {/* Security Notice */}
          <Section style={securityNoticeSection}>
            <Row>
              <Column style={iconCol}>
                <Text style={shieldIcon}>🔒</Text>
              </Column>
              <Column style={noticeContentCol}>
                <Text style={noticeTitle}>Security Notice</Text>
                <Text style={noticeText}>
                  This password reset was requested from a device in San
                  Francisco, CA on March 26, 2026 at 10:42 AM UTC. If you
                  did not request this change, please secure your account
                  immediately.
                </Text>
              </Column>
            </Row>
          </Section>

          {/* CTA Button */}
          <Section style={ctaSection}>
            <Button
              style={ctaButton}
              href="https://app.example.com/reset-password?token=abc123"
            >
              Reset your password
            </Button>
          </Section>

          {/* Expiration Notice */}
          <Section style={expirationSection}>
            <Text style={expirationText}>
              This link will expire in{" "}
              <span style={expirationBold}>1 hour</span>. After that, you&apos;ll
              need to request a new password reset.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Didn't request this */}
          <Section style={didntRequestSection}>
            <Heading as="h2" style={subheading}>
              Didn&apos;t request this?
            </Heading>
            <Text style={paragraph}>
              If you didn&apos;t request a password reset, you can safely ignore
              this email. Your password will not be changed. However, if you
              believe someone may be trying to access your account, we
              recommend{" "}
              <Link
                href="https://app.example.com/account/security"
                style={inlineLink}
              >
                reviewing your security settings
              </Link>{" "}
              and enabling two-factor authentication.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Fallback Link */}
          <Section style={fallbackSection}>
            <Text style={fallbackLabel}>
              Button not working? Copy and paste this link into your browser:
            </Text>
            <Text style={fallbackUrl}>
              https://app.example.com/reset-password?token=abc123
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              This is an automated security email from{" "}
              <Link href="https://example.com" style={footerLink}>
                MailCraft
              </Link>
              . Please do not reply to this message.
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

export default TransactionalPasswordReset;

export const metadata = {
  name: "Password Reset",
  slug: "transactional-password-reset",
  description:
    "Password reset email with security notice, reset button, 1-hour expiration warning, and fallback link.",
  category: "transactional",
  tags: ["transactional", "password", "reset", "security", "authentication"],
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

const securityNoticeSection: React.CSSProperties = {
  padding: "16px 40px",
};

const iconCol: React.CSSProperties = {
  width: "40px",
  verticalAlign: "top",
};

const shieldIcon: React.CSSProperties = {
  fontSize: "24px",
  margin: "0",
  lineHeight: "28px",
};

const noticeContentCol: React.CSSProperties = {
  paddingLeft: "12px",
  verticalAlign: "top",
  backgroundColor: "#FAFAF8",
  borderLeft: "3px solid #E85D3A",
  padding: "12px 16px",
  borderRadius: "0 6px 6px 0",
};

const noticeTitle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 6px",
};

const noticeText: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#6B7280",
  margin: "0",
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

const didntRequestSection: React.CSSProperties = {
  padding: "24px 40px",
};

const inlineLink: React.CSSProperties = {
  color: "#E85D3A",
  textDecoration: "underline",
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
