import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Img,
  Hr,
  Link,
  Preview,
  Row,
  Column,
} from "@react-email/components";

const HardwareReceipt = () => {
  return (
    <Html>
      <Head />
      <Preview>Your receipt from HardwareCo - Order ML4F5L8522</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header: logo + Receipt */}
          <Section style={headerSection}>
            <Row>
              <Column style={headerLeft}>
                <Img
                  src="/gallery/hardwareco-logo.png"
                  width="42"
                  height="42"
                  alt="HardwareCo"
                />
              </Column>
              <Column style={headerRight}>
                <Text style={receiptTitle}>Receipt</Text>
              </Column>
            </Row>
          </Section>

          {/* Rewards card savings note */}
          <Section style={promoSection}>
            <Text style={promoText}>
              Save 3% on all your HardwareCo purchases with the HardwareCo Rewards Card.
              <sup>1</sup>{" "}
              <Link href="https://hardwareco.example/rewards-card" style={promoLink}>
                Apply and use in minutes
              </Link>
              <sup>2</sup>
            </Text>
          </Section>

          {/* Info table */}
          <Section style={infoTable}>
            <Row style={infoRow}>
              <Column style={infoLabelColumn}>
                <Text style={infoLabel}>Account</Text>
              </Column>
              <Column style={infoValueColumn}>
                <Text style={infoValue}>
                  <Link href="mailto:sam.rivera@example.com" style={infoLink}>
                    sam.rivera@example.com
                  </Link>
                </Text>
              </Column>
            </Row>
            <Row style={infoRow}>
              <Column style={infoLabelColumn}>
                <Text style={infoLabel}>Invoice Date</Text>
              </Column>
              <Column style={infoValueColumn}>
                <Text style={infoValue}>18 Jan 2023</Text>
              </Column>
            </Row>
            <Row style={infoRow}>
              <Column style={infoLabelColumn}>
                <Text style={infoLabel}>Order ID</Text>
              </Column>
              <Column style={infoValueColumn}>
                <Text style={infoValue}>
                  <Link href="https://example.com/order/ML4F5L8522" style={infoLink}>
                    ML4F5L8522
                  </Link>
                </Text>
              </Column>
            </Row>
            <Row style={infoRow}>
              <Column style={infoLabelColumn}>
                <Text style={infoLabel}>Document No.</Text>
              </Column>
              <Column style={infoValueColumn}>
                <Text style={infoValue}>1234567890</Text>
              </Column>
            </Row>
            <Row style={infoRow}>
              <Column style={infoLabelColumn}>
                <Text style={infoLabel}>Billed To</Text>
              </Column>
              <Column style={infoValueColumn}>
                <Text style={infoValue}>
                  Card ···· 7679
                </Text>
              </Column>
            </Row>
          </Section>

          {/* Online store section header */}
          <Section style={storeHeaderSection}>
            <Img
              src="/gallery/hardwareco-logo.png"
              width="20"
              height="20"
              alt="Online Store"
              style={storeIcon}
            />
            <Text style={storeHeaderText}>Online Store</Text>
          </Section>

          <Hr style={lightDivider} />

          {/* Product row */}
          <Section style={productSection}>
            <Row>
              <Column style={productImageColumn}>
                <Img
                  src="/gallery/hardwareco-product.png"
                  width="64"
                  height="64"
                  alt="Wireless keyboard"
                  style={productImage}
                />
              </Column>
              <Column style={productDetailsColumn}>
                <Text style={productName}>Wireless Mechanical Keyboard</Text>
                <Text style={productSubtitle}>
                  Compact layout — Qty 1
                </Text>
                <Text style={productSubtitle}>Ships by: Jan 20, 2023</Text>
              </Column>
              <Column style={productPriceColumn}>
                <Text style={productPrice}>$129.00</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={lightDivider} />

          {/* Total */}
          <Section style={totalSection}>
            <Row>
              <Column style={totalLabelColumn}>
                <Text style={totalLabel}>TOTAL</Text>
              </Column>
              <Column style={totalValueColumn}>
                <Text style={totalValue}>$129.00</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={heavyDivider} />

          {/* Rewards card promo */}
          <Section style={cardPromoSection}>
            <Text style={cardPromoTitle}>
              Earn 3% back with the HardwareCo Rewards Card.
            </Text>
            <Text style={cardPromoText}>
              3% cash back on every HardwareCo purchase with the Rewards Card.
              Automatically applied as a credit to your HardwareCo account balance.
            </Text>
            <Text style={cardPromoLink}>
              <Link href="https://hardwareco.example/rewards-card" style={applyLink}>
                Apply now
              </Link>
            </Text>
          </Section>

          <Hr style={lightDivider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerSmall}>
              <sup>1</sup> 3% savings is earned as cash back and is added to your
              HardwareCo account balance when transactions post to your Rewards
              Card account. Cash back can also be applied as a credit on your
              statement balance.
            </Text>
            <Text style={footerSmall}>
              <sup>2</sup> Subject to credit approval. Valid only where the Rewards
              Card is available.
            </Text>
            <Text style={footerLinks}>
              <Link href="https://example.com/account" style={footerLink}>
                Account Settings
              </Link>
              {" · "}
              <Link href="https://example.com/terms" style={footerLink}>
                Terms of Sale
              </Link>
              {" · "}
              <Link href="https://example.com/privacy" style={footerLink}>
                Privacy Policy
              </Link>
            </Text>
            <Text style={copyright}>
              Copyright © 2023 HardwareCo Components, Inc.
              <br />
              All rights reserved
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default HardwareReceipt;

export const metadata = {
  name: "Hardware Receipt",
  slug: "hardware-receipt",
  description:
    "Purchase receipt email from a fictional hardware store with order details, product line items, total, and a rewards card promotion.",
  category: "transactional" as const,
  tags: ["transactional", "receipt", "purchase", "ecommerce"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "660px",
  margin: "0 auto",
  padding: "0 20px",
};

const headerSection: React.CSSProperties = {
  padding: "24px 0",
};

const headerLeft: React.CSSProperties = {
  width: "50%",
  verticalAlign: "middle",
};

const headerRight: React.CSSProperties = {
  width: "50%",
  textAlign: "right" as const,
  verticalAlign: "middle",
};

const receiptTitle: React.CSSProperties = {
  fontSize: "32px",
  fontWeight: 300,
  color: "#888888",
  margin: "0",
};

const promoSection: React.CSSProperties = {
  padding: "0 0 16px",
};

const promoText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#333333",
  margin: "0",
};

const promoLink: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "none",
};

const infoTable: React.CSSProperties = {
  backgroundColor: "#fafafa",
  borderRadius: "4px",
  padding: "16px 20px",
  margin: "0 0 24px",
};

const infoRow: React.CSSProperties = {
  margin: "0",
};

const infoLabelColumn: React.CSSProperties = {
  width: "40%",
  verticalAlign: "top",
};

const infoValueColumn: React.CSSProperties = {
  width: "60%",
  verticalAlign: "top",
};

const infoLabel: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "24px",
  color: "#999999",
  fontWeight: 600,
  textTransform: "uppercase" as const,
  margin: "0",
};

const infoValue: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#333333",
  margin: "0",
};

const infoLink: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "none",
};

const storeHeaderSection: React.CSSProperties = {
  padding: "16px 0 8px",
};

const storeIcon: React.CSSProperties = {
  display: "inline",
  verticalAlign: "middle",
  marginRight: "8px",
};

const storeHeaderText: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  color: "#333333",
  margin: "0",
  display: "inline",
  verticalAlign: "middle",
};

const lightDivider: React.CSSProperties = {
  borderColor: "#e5e5e5",
  margin: "0",
};

const productSection: React.CSSProperties = {
  padding: "16px 0",
};

const productImageColumn: React.CSSProperties = {
  width: "64px",
  verticalAlign: "top",
};

const productImage: React.CSSProperties = {
  borderRadius: "12px",
};

const productDetailsColumn: React.CSSProperties = {
  paddingLeft: "16px",
  verticalAlign: "top",
};

const productName: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "#333333",
  margin: "0 0 2px",
  lineHeight: "20px",
};

const productSubtitle: React.CSSProperties = {
  fontSize: "12px",
  color: "#999999",
  margin: "0",
  lineHeight: "18px",
};

const productPriceColumn: React.CSSProperties = {
  textAlign: "right" as const,
  verticalAlign: "top",
  width: "80px",
};

const productPrice: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "#333333",
  margin: "0",
};

const totalSection: React.CSSProperties = {
  padding: "12px 0",
};

const totalLabelColumn: React.CSSProperties = {
  verticalAlign: "middle",
};

const totalLabel: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#333333",
  letterSpacing: "1px",
  margin: "0",
};

const totalValueColumn: React.CSSProperties = {
  textAlign: "right" as const,
  verticalAlign: "middle",
};

const totalValue: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#333333",
  margin: "0",
};

const heavyDivider: React.CSSProperties = {
  borderColor: "#cccccc",
  margin: "0",
};

const cardPromoSection: React.CSSProperties = {
  padding: "24px 0",
};

const cardPromoTitle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  color: "#333333",
  margin: "0 0 8px",
};

const cardPromoText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#666666",
  margin: "0 0 12px",
};

const cardPromoLink: React.CSSProperties = {
  margin: "0",
};

const applyLink: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "none",
  fontSize: "14px",
};

const footerSection: React.CSSProperties = {
  padding: "24px 0 32px",
};

const footerSmall: React.CSSProperties = {
  fontSize: "11px",
  lineHeight: "16px",
  color: "#999999",
  margin: "0 0 8px",
};

const footerLinks: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#1d4ed8",
  margin: "16px 0 12px",
  textAlign: "center" as const,
};

const footerLink: React.CSSProperties = {
  color: "#1d4ed8",
  textDecoration: "none",
};

const copyright: React.CSSProperties = {
  fontSize: "11px",
  lineHeight: "16px",
  color: "#999999",
  margin: "0",
  textAlign: "center" as const,
};
