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

const NewsletterProduct = () => {
  return (
    <Html>
      <Head />
      <Preview>What&apos;s new in MailCraft — March 2026 product updates</Preview>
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
            <Text style={versionBadge}>v2.4 — MARCH 2026</Text>
            <Heading style={heading}>What&apos;s New</Heading>
            <Text style={introParagraph}>
              We&apos;ve been busy shipping features you&apos;ve been asking for. Here&apos;s
              everything new in MailCraft this month.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Feature 1 */}
          <Section style={featureSection}>
            <Row>
              <Column style={featureIconColumn}>
                <div style={featureIconCircle}>
                  <Text style={featureIconText}>🎯</Text>
                </div>
              </Column>
              <Column style={featureTextColumn}>
                <Text style={featureLabel}>NEW</Text>
                <Heading as="h2" style={featureTitle}>
                  A/B Testing for Templates
                </Heading>
              </Column>
            </Row>
            <Text style={featureDescription}>
              Test up to 4 template variants side by side. Set your audience
              split, pick a winning metric (opens, clicks, or conversions), and
              let MailCraft automatically send the best performer to the rest of
              your list.
            </Text>
            <Img
              src="https://via.placeholder.com/520x240/F3F4F6/4B4B4B?text=A/B+Testing+UI"
              width="520"
              height="240"
              alt="A/B Testing interface"
              style={featureImage}
            />
          </Section>

          <Hr style={dividerInset} />

          {/* Feature 2 */}
          <Section style={featureSection}>
            <Row>
              <Column style={featureIconColumn}>
                <div style={featureIconCircle}>
                  <Text style={featureIconText}>🌙</Text>
                </div>
              </Column>
              <Column style={featureTextColumn}>
                <Text style={featureLabel}>NEW</Text>
                <Heading as="h2" style={featureTitle}>
                  Dark Mode Preview
                </Heading>
              </Column>
            </Row>
            <Text style={featureDescription}>
              Preview exactly how your emails render in dark mode across major
              clients. Our new toggle in the editor lets you switch between
              light and dark previews instantly, so you can fine-tune colors and
              contrast before hitting send.
            </Text>
          </Section>

          <Hr style={dividerInset} />

          {/* Feature 3 */}
          <Section style={featureSection}>
            <Row>
              <Column style={featureIconColumn}>
                <div style={featureIconCircle}>
                  <Text style={featureIconText}>⚡</Text>
                </div>
              </Column>
              <Column style={featureTextColumn}>
                <Text style={featureLabel}>IMPROVED</Text>
                <Heading as="h2" style={featureTitle}>
                  Faster Export Pipeline
                </Heading>
              </Column>
            </Row>
            <Text style={featureDescription}>
              HTML exports are now 3x faster. We&apos;ve rebuilt the rendering
              pipeline from the ground up — templates with complex layouts that
              used to take 4-5 seconds now export in under 1.5 seconds. Image
              optimization runs in parallel, so large templates with many assets
              feel instant.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* CTA */}
          <Section style={ctaSection}>
            <Heading as="h2" style={ctaHeading}>
              See the full changelog
            </Heading>
            <Text style={ctaText}>
              These are just the highlights. We also shipped 12 bug fixes and 8
              smaller improvements this month.
            </Text>
            <Button style={ctaButton} href="https://example.com/changelog">
              View changelog
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              You&apos;re receiving this because you opted into product updates.
            </Text>
            <Text style={footerText}>
              <Link href="https://example.com/preferences" style={footerLink}>
                Manage preferences
              </Link>
              {" · "}
              <Link href="https://example.com/unsubscribe" style={footerLink}>
                Unsubscribe
              </Link>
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

export default NewsletterProduct;

export const metadata = {
  name: "Product Update",
  slug: "newsletter-product",
  description:
    "Product update newsletter with version badge, feature announcements with icons, and a CTA linking to the full changelog.",
  category: "newsletter",
  tags: ["newsletter", "product", "updates", "changelog", "features"],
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

const versionBadge: React.CSSProperties = {
  display: "inline-block",
  fontSize: "11px",
  fontWeight: 700,
  color: "#E85D3A",
  backgroundColor: "#FEF0EC",
  padding: "4px 12px",
  borderRadius: "12px",
  letterSpacing: "0.5px",
  margin: "0 0 16px",
};

const heading: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "36px",
  margin: "0 0 16px",
};

const introParagraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const dividerInset: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
  borderStyle: "dashed",
};

const featureSection: React.CSSProperties = {
  padding: "28px 40px",
};

const featureIconColumn: React.CSSProperties = {
  width: "48px",
  verticalAlign: "top",
};

const featureIconCircle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "20px",
  backgroundColor: "#FEF0EC",
  textAlign: "center" as const,
  lineHeight: "40px",
};

const featureIconText: React.CSSProperties = {
  fontSize: "18px",
  margin: "0",
  lineHeight: "40px",
};

const featureTextColumn: React.CSSProperties = {
  paddingLeft: "12px",
  verticalAlign: "middle",
};

const featureLabel: React.CSSProperties = {
  display: "inline-block",
  fontSize: "10px",
  fontWeight: 700,
  color: "#FFFFFF",
  backgroundColor: "#E85D3A",
  padding: "2px 8px",
  borderRadius: "3px",
  letterSpacing: "0.5px",
  margin: "0 0 6px",
};

const featureTitle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "26px",
  margin: "0",
};

const featureDescription: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "16px 0 0",
};

const featureImage: React.CSSProperties = {
  display: "block",
  width: "100%",
  borderRadius: "6px",
  marginTop: "20px",
  border: "1px solid #E5E5E3",
};

const ctaSection: React.CSSProperties = {
  padding: "32px 40px",
  textAlign: "center" as const,
};

const ctaHeading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "28px",
  margin: "0 0 8px",
};

const ctaText: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0 0 20px",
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

const footerSection: React.CSSProperties = {
  padding: "24px 40px 32px",
  textAlign: "center" as const,
};

const footerText: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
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
  margin: "8px 0 0",
};
