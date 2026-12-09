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

const MarketingSale = () => {
  return (
    <Html>
      <Head />
      <Preview>50% OFF everything — this weekend only!</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Text style={brandName}>ACME STORE</Text>
          </Section>

          {/* Hero Discount Banner */}
          <Section style={heroBanner}>
            <Text style={heroEyebrow}>WEEKEND FLASH SALE</Text>
            <Heading style={heroDiscount}>50% OFF</Heading>
            <Text style={heroSubtitle}>
              Everything in the store. No exclusions.
            </Text>
          </Section>

          {/* Promo Code */}
          <Section style={promoSection}>
            <Text style={promoLabel}>Use code at checkout:</Text>
            <div style={promoCodeBox}>
              <Text style={promoCode}>FLASH50</Text>
            </div>
          </Section>

          {/* Featured Products */}
          <Section style={productsSection}>
            <Heading as="h2" style={subheading}>
              Featured picks
            </Heading>

            <Row style={productRow}>
              <Column style={productCard}>
                <div style={productImagePlaceholder}>
                  <Text style={productEmoji}>👟</Text>
                </div>
                <Text style={productName}>Classic Runner</Text>
                <Text style={productPriceOld}>$120</Text>
                <Text style={productPriceNew}>$60</Text>
              </Column>
              <Column style={productSpacer} />
              <Column style={productCard}>
                <div style={productImagePlaceholder}>
                  <Text style={productEmoji}>🎒</Text>
                </div>
                <Text style={productName}>Urban Backpack</Text>
                <Text style={productPriceOld}>$89</Text>
                <Text style={productPriceNew}>$44.50</Text>
              </Column>
              <Column style={productSpacer} />
              <Column style={productCard}>
                <div style={productImagePlaceholder}>
                  <Text style={productEmoji}>⌚</Text>
                </div>
                <Text style={productName}>Minimal Watch</Text>
                <Text style={productPriceOld}>$199</Text>
                <Text style={productPriceNew}>$99.50</Text>
              </Column>
            </Row>
          </Section>

          {/* Urgency */}
          <Section style={urgencySection}>
            <div style={urgencyBox}>
              <Text style={urgencyIcon}>⏰</Text>
              <Text style={urgencyText}>
                Hurry — sale ends Sunday at midnight!
              </Text>
            </div>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/shop">
              Shop the Sale
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Free shipping on orders over $50.{" "}
              <Link href="https://example.com/terms" style={footerLink}>
                Terms apply
              </Link>
              .
            </Text>
            <Text style={footerMuted}>
              © 2026 ACME Store. All rights reserved.
              {" "}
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

export default MarketingSale;

export const metadata = {
  name: "Sale Promotion",
  slug: "marketing-sale",
  description:
    "Bold sale/promotion email with discount banner, promo code, featured products, and urgency messaging.",
  category: "marketing" as const,
  tags: ["marketing", "sale", "promotion", "discount", "ecommerce"],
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

const heroBanner: React.CSSProperties = {
  backgroundColor: "#E85D3A",
  padding: "40px 40px",
  textAlign: "center" as const,
  margin: "24px 0 0",
};

const heroEyebrow: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 700,
  color: "#FFFFFF",
  letterSpacing: "3px",
  margin: "0 0 8px",
  opacity: 0.9,
};

const heroDiscount: React.CSSProperties = {
  fontSize: "56px",
  fontWeight: 700,
  color: "#FFFFFF",
  lineHeight: "64px",
  margin: "0 0 8px",
};

const heroSubtitle: React.CSSProperties = {
  fontSize: "18px",
  color: "#FFFFFF",
  margin: "0",
  opacity: 0.9,
};

const promoSection: React.CSSProperties = {
  padding: "28px 40px 8px",
  textAlign: "center" as const,
};

const promoLabel: React.CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  margin: "0 0 8px",
};

const promoCodeBox: React.CSSProperties = {
  display: "inline-block",
  border: "2px dashed #E85D3A",
  borderRadius: "6px",
  padding: "12px 28px",
  backgroundColor: "#FEF0EC",
};

const promoCode: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "0",
  letterSpacing: "4px",
};

const productsSection: React.CSSProperties = {
  padding: "24px 40px 8px",
};

const subheading: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "24px",
  margin: "0 0 20px",
  textAlign: "center" as const,
};

const productRow: React.CSSProperties = {
  marginBottom: "8px",
};

const productCard: React.CSSProperties = {
  textAlign: "center" as const,
  verticalAlign: "top",
  width: "30%",
};

const productSpacer: React.CSSProperties = {
  width: "5%",
};

const productImagePlaceholder: React.CSSProperties = {
  width: "100%",
  height: "100px",
  backgroundColor: "#FAFAF8",
  borderRadius: "8px",
  textAlign: "center" as const,
  lineHeight: "100px",
  border: "1px solid #E5E5E3",
};

const productEmoji: React.CSSProperties = {
  fontSize: "36px",
  margin: "0",
  lineHeight: "100px",
};

const productName: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "8px 0 4px",
};

const productPriceOld: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "0",
  textDecoration: "line-through",
};

const productPriceNew: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "2px 0 0",
};

const urgencySection: React.CSSProperties = {
  padding: "16px 40px 8px",
};

const urgencyBox: React.CSSProperties = {
  backgroundColor: "#FEF9C3",
  borderRadius: "6px",
  padding: "14px 20px",
  textAlign: "center" as const,
  border: "1px solid #EAB308",
};

const urgencyIcon: React.CSSProperties = {
  fontSize: "20px",
  margin: "0 0 4px",
};

const urgencyText: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#1A1A1A",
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

const footerMutedLink: React.CSSProperties = {
  color: "#6B7280",
  textDecoration: "underline",
};
