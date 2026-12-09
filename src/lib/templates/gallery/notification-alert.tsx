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

const NotificationAlert = () => {
  return (
    <Html>
      <Head />
      <Preview>Security alert: New sign-in to your account</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Text style={brandName}>ACME</Text>
          </Section>

          {/* Icon + Alert */}
          <Section style={alertSection}>
            <div style={iconCircle}>
              <Text style={iconText}>🔔</Text>
            </div>
            <Heading style={heading}>New Sign-in Detected</Heading>
            <Text style={message}>
              We noticed a new sign-in to your account from a device we
              don&apos;t recognize. If this was you, no action is needed. If you
              don&apos;t recognize this activity, please secure your account
              immediately.
            </Text>
          </Section>

          {/* Details Box */}
          <Section style={detailsSection}>
            <div style={detailsBox}>
              <Text style={detailLine}>
                <Text style={detailLabel}>Device:</Text>{" "}
                Chrome on macOS
              </Text>
              <Text style={detailLine}>
                <Text style={detailLabel}>Location:</Text>{" "}
                San Francisco, CA, United States
              </Text>
              <Text style={detailLine}>
                <Text style={detailLabel}>Time:</Text>{" "}
                March 26, 2026 at 2:34 PM (PST)
              </Text>
            </div>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/security">
              Review Activity
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Getting too many alerts?{" "}
              <Link href="https://example.com/notification-preferences" style={footerLink}>
                Manage notification preferences
              </Link>
            </Text>
            <Text style={footerMuted}>
              © 2026 ACME. This is an automated security notification.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default NotificationAlert;

export const metadata = {
  name: "System Alert",
  slug: "notification-alert",
  description:
    "System notification email with icon, alert title, message details, action button, and notification preferences link.",
  category: "notification" as const,
  tags: ["notification", "alert", "security", "system", "transactional"],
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

const brandName: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0",
  letterSpacing: "2px",
};

const alertSection: React.CSSProperties = {
  padding: "32px 40px 24px",
  textAlign: "center" as const,
};

const iconCircle: React.CSSProperties = {
  width: "64px",
  height: "64px",
  borderRadius: "32px",
  backgroundColor: "#FEF0EC",
  textAlign: "center" as const,
  lineHeight: "64px",
  margin: "0 auto 20px",
};

const iconText: React.CSSProperties = {
  fontSize: "28px",
  margin: "0",
  lineHeight: "64px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "32px",
  margin: "0 0 16px",
};

const message: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "left" as const,
};

const detailsSection: React.CSSProperties = {
  padding: "0 40px 8px",
};

const detailsBox: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  borderRadius: "8px",
  padding: "20px 24px",
  border: "1px solid #E5E5E3",
};

const detailLine: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0 0 6px",
};

const detailLabel: React.CSSProperties = {
  fontWeight: 700,
  color: "#1A1A1A",
};

const ctaSection: React.CSSProperties = {
  padding: "24px 40px 32px",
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
  textAlign: "center" as const,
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
  textAlign: "center" as const,
};
