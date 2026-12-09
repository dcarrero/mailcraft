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
} from "@react-email/components";

const MinimalSingleCta = () => {
  return (
    <Html>
      <Head />
      <Preview>Your report is ready to download</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Content */}
          <Section style={contentSection}>
            <Text style={paragraph}>
              Your monthly analytics report for March 2026 is ready. It
              includes traffic trends, conversion metrics, and actionable
              recommendations for next month.
            </Text>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/report/march-2026">
              Download Report
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerMuted}>
              Sent by{" "}
              <Link href="https://example.com" style={footerLink}>
                ACME
              </Link>
              {" · "}
              <Link href="https://example.com/unsubscribe" style={footerMutedLink}>
                Unsubscribe
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default MinimalSingleCta;

export const metadata = {
  name: "Single CTA",
  slug: "minimal-single-cta",
  description:
    "Ultra-clean email with one short message and a single prominent call-to-action button. Nothing else.",
  category: "minimal" as const,
  tags: ["minimal", "cta", "clean", "simple", "action"],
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

const contentSection: React.CSSProperties = {
  padding: "48px 40px 8px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "28px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "center" as const,
};

const ctaSection: React.CSSProperties = {
  padding: "24px 40px 48px",
  textAlign: "center" as const,
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#E85D3A",
  color: "#FFFFFF",
  fontSize: "16px",
  fontWeight: 700,
  padding: "14px 40px",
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

const footerMuted: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#6B7280",
  margin: "0",
  textAlign: "center" as const,
};

const footerLink: React.CSSProperties = {
  color: "#6B7280",
  textDecoration: "none",
  fontWeight: 700,
};

const footerMutedLink: React.CSSProperties = {
  color: "#6B7280",
  textDecoration: "underline",
};
