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

const CloudStorageResetPassword = () => {
  return (
    <Html>
      <Head />
      <Preview>Reset your StorageCo password</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/storageco-logo.png"
              width="40"
              height="33"
              alt="StorageCo"
            />
          </Section>

          {/* Main Content */}
          <Section style={contentSection}>
            <Text style={greeting}>Hi Sam,</Text>
            <Text style={paragraph}>
              Someone recently requested a password change for your StorageCo
              account. If this was you, you can set a new password here:
            </Text>

            <Section style={ctaSection}>
              <Button style={ctaButton} href="https://app.storageco.example/reset">
                Reset password
              </Button>
            </Section>

            <Text style={paragraph}>
              If you don&apos;t want to change your password or didn&apos;t request this,
              just ignore and delete this message.
            </Text>
            <Text style={paragraph}>
              To keep your account secure, please don&apos;t forward this email to
              anyone. See our{" "}
              <Link href="https://help.storageco.example" style={inlineLink}>
                Help Center
              </Link>{" "}
              for more security tips.
            </Text>
            <Text style={signOff}>Happy storing!</Text>
          </Section>

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              This message was sent from StorageCo to{" "}
              <Link href="mailto:sam@example.com" style={footerLink}>
                sam@example.com
              </Link>
              .
            </Text>
            <Text style={footerCopy}>
              © 2026 StorageCo Cloud Storage
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default CloudStorageResetPassword;

export const metadata = {
  name: "Cloud Storage Reset Password",
  slug: "cloud-storage-reset-password",
  description:
    "Password reset email for a fictional cloud storage service, with a reset button, security advice about not forwarding, and Help Center link.",
  category: "transactional" as const,
  tags: ["transactional", "password", "reset", "storage"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "580px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "5px",
  overflow: "hidden",
  border: "1px solid #eee",
  marginTop: "40px",
  marginBottom: "40px",
};

const logoSection: React.CSSProperties = {
  padding: "32px 40px 0",
};

const contentSection: React.CSSProperties = {
  padding: "24px 40px 32px",
};

const greeting: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#1e1e1e",
  fontWeight: 700,
  margin: "0 0 16px",
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#484848",
  margin: "0 0 16px",
};

const ctaSection: React.CSSProperties = {
  textAlign: "center" as const,
  padding: "16px 0 24px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#0e7490",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 700,
  padding: "14px 0",
  borderRadius: "4px",
  textDecoration: "none",
  display: "block",
  width: "210px",
  textAlign: "center" as const,
  margin: "0 auto",
};

const inlineLink: React.CSSProperties = {
  color: "#0e7490",
  textDecoration: "underline",
};

const signOff: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#484848",
  margin: "16px 0 0",
};

const footerSection: React.CSSProperties = {
  padding: "16px 40px 32px",
  borderTop: "1px solid #eee",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#b7b7b7",
  margin: "0 0 4px",
};

const footerLink: React.CSSProperties = {
  color: "#b7b7b7",
  textDecoration: "underline",
};

const footerCopy: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#b7b7b7",
  margin: "0",
};
