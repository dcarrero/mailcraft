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

const MarketingProductLaunch = () => {
  return (
    <Html>
      <Head />
      <Preview>Introducing Aurora — the smarter way to manage your workflows</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Text style={brandName}>ACME</Text>
          </Section>

          {/* Hero */}
          <Section style={heroSection}>
            <Text style={eyebrow}>NEW PRODUCT</Text>
            <Heading style={heading}>Introducing Aurora</Heading>
            <Text style={tagline}>
              The smarter way to manage your workflows. Built for teams that
              move fast and ship often.
            </Text>
          </Section>

          {/* Feature Highlights */}
          <Section style={featuresSection}>
            <Heading as="h2" style={subheading}>
              Why you&apos;ll love it
            </Heading>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>⚡</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>Lightning Fast</Text>
                <Text style={featureDescription}>
                  Process tasks 10x faster with our new AI-powered engine.
                  No more waiting around.
                </Text>
              </Column>
            </Row>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>🔗</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>Seamless Integrations</Text>
                <Text style={featureDescription}>
                  Connect with 200+ tools you already use: chat, docs, code
                  hosting, design tools and more.
                </Text>
              </Column>
            </Row>

            <Row style={featureRow}>
              <Column style={iconColumn}>
                <div style={iconCircle}>
                  <Text style={iconText}>🛡️</Text>
                </div>
              </Column>
              <Column style={featureContent}>
                <Text style={featureTitle}>Enterprise Security</Text>
                <Text style={featureDescription}>
                  SOC 2 compliant, end-to-end encryption, and SSO out of the
                  box. Your data stays yours.
                </Text>
              </Column>
            </Row>
          </Section>

          {/* Pricing */}
          <Section style={pricingSection}>
            <div style={pricingBox}>
              <Text style={pricingLabel}>Starting at</Text>
              <Text style={pricingAmount}>$29/mo</Text>
              <Text style={pricingNote}>
                Free for up to 5 users. No credit card required.
              </Text>
            </div>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/get-started">
              Get Started
            </Button>
            <Text style={ctaSubtext}>
              14-day free trial &middot; Cancel anytime
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Have questions?{" "}
              <Link href="mailto:hello@example.com" style={footerLink}>
                We&apos;d love to help
              </Link>
              .
            </Text>
            <Text style={footerMuted}>
              © 2026 ACME Inc. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default MarketingProductLaunch;

export const metadata = {
  name: "Product Launch",
  slug: "marketing-product-launch",
  description:
    "Product launch announcement with hero section, feature highlights, pricing, and a bold call-to-action.",
  category: "marketing" as const,
  tags: ["marketing", "product", "launch", "announcement", "features"],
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
  fontSize: "20px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "0",
  letterSpacing: "2px",
};

const heroSection: React.CSSProperties = {
  padding: "32px 40px 24px",
};

const eyebrow: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#E85D3A",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 12px",
};

const heading: React.CSSProperties = {
  fontSize: "32px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "40px",
  margin: "0 0 16px",
};

const tagline: React.CSSProperties = {
  fontSize: "18px",
  lineHeight: "28px",
  color: "#4B4B4B",
  margin: "0",
};

const subheading: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "24px",
  margin: "0 0 24px",
};

const featuresSection: React.CSSProperties = {
  padding: "8px 40px 8px",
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

const pricingSection: React.CSSProperties = {
  padding: "16px 40px 8px",
};

const pricingBox: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  borderRadius: "8px",
  padding: "24px",
  textAlign: "center" as const,
  border: "1px solid #E5E5E3",
};

const pricingLabel: React.CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  margin: "0 0 4px",
};

const pricingAmount: React.CSSProperties = {
  fontSize: "36px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 8px",
  lineHeight: "44px",
};

const pricingNote: React.CSSProperties = {
  fontSize: "14px",
  color: "#4B4B4B",
  margin: "0",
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

const ctaSubtext: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "12px 0 0",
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
