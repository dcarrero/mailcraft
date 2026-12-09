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

const TransactionalReceipt = () => {
  return (
    <Html>
      <Head />
      <Preview>Your order #MC-20260326 has been confirmed</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Heading style={heading}>Order Confirmed</Heading>
            <Text style={paragraph}>
              Thank you for your purchase! We&apos;ve received your order and it&apos;s
              being processed.
            </Text>
          </Section>

          {/* Order Number */}
          <Section style={orderInfoSection}>
            <Row>
              <Column>
                <Text style={labelText}>Order Number</Text>
                <Text style={valueText}>#MC-20260326</Text>
              </Column>
              <Column style={{ textAlign: "right" as const }}>
                <Text style={labelText}>Order Date</Text>
                <Text style={valueText}>March 26, 2026</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Items Table Header */}
          <Section style={tableSection}>
            <Row>
              <Column style={itemNameHeaderCol}>
                <Text style={tableHeader}>Item</Text>
              </Column>
              <Column style={qtyHeaderCol}>
                <Text style={{ ...tableHeader, textAlign: "center" as const }}>
                  Qty
                </Text>
              </Column>
              <Column style={priceHeaderCol}>
                <Text style={{ ...tableHeader, textAlign: "right" as const }}>
                  Price
                </Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Item 1 */}
            <Row>
              <Column style={itemNameCol}>
                <Text style={itemName}>Pro Plan — Annual</Text>
                <Text style={itemDescription}>
                  Unlimited templates, no badge, integrations
                </Text>
              </Column>
              <Column style={qtyCol}>
                <Text style={qtyText}>1</Text>
              </Column>
              <Column style={priceCol}>
                <Text style={priceText}>$96.00</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Item 2 */}
            <Row>
              <Column style={itemNameCol}>
                <Text style={itemName}>Custom Domain Add-on</Text>
                <Text style={itemDescription}>
                  Send from your own domain
                </Text>
              </Column>
              <Column style={qtyCol}>
                <Text style={qtyText}>1</Text>
              </Column>
              <Column style={priceCol}>
                <Text style={priceText}>$24.00</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Totals */}
            <Row style={totalsRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalsLabel}>Subtotal</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalsValue}>$120.00</Text>
              </Column>
            </Row>
            <Row style={totalsRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalsLabel}>Tax (10%)</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalsValue}>$12.00</Text>
              </Column>
            </Row>
            <Row style={totalFinalRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalFinalLabel}>Total</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalFinalValue}>$132.00</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Shipping Address */}
          <Section style={addressSection}>
            <Heading as="h2" style={subheading}>
              Shipping Address
            </Heading>
            <Text style={addressText}>
              Jane Smith
              <br />
              1234 Elm Street, Apt 5B
              <br />
              San Francisco, CA 94102
              <br />
              United States
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Support */}
          <Section style={supportSection}>
            <Text style={paragraph}>
              Have questions about your order? Our support team is here to help.
            </Text>
            <Button
              style={ctaButton}
              href="https://example.com/support"
            >
              Contact Support
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              You received this email because you made a purchase at{" "}
              <Link href="https://example.com" style={footerLink}>
                MailCraft
              </Link>
              .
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

export default TransactionalReceipt;

export const metadata = {
  name: "Order Receipt",
  slug: "transactional-receipt",
  description:
    "Order confirmation email with itemized table, totals breakdown, shipping address, and support link.",
  category: "transactional",
  tags: ["transactional", "receipt", "order", "confirmation", "ecommerce"],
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

const orderInfoSection: React.CSSProperties = {
  padding: "16px 40px",
  backgroundColor: "#FAFAF8",
  borderRadius: "6px",
  margin: "0 40px 16px",
};

const labelText: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 4px",
};

const valueText: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const tableSection: React.CSSProperties = {
  padding: "24px 40px",
};

const tableHeader: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0",
};

const itemNameHeaderCol: React.CSSProperties = {
  width: "60%",
};

const qtyHeaderCol: React.CSSProperties = {
  width: "15%",
  textAlign: "center" as const,
};

const priceHeaderCol: React.CSSProperties = {
  width: "25%",
  textAlign: "right" as const,
};

const tableDivider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "12px 0",
};

const itemNameCol: React.CSSProperties = {
  width: "60%",
  verticalAlign: "top",
};

const qtyCol: React.CSSProperties = {
  width: "15%",
  textAlign: "center" as const,
  verticalAlign: "top",
};

const priceCol: React.CSSProperties = {
  width: "25%",
  textAlign: "right" as const,
  verticalAlign: "top",
};

const itemName: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 2px",
};

const itemDescription: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "0",
};

const qtyText: React.CSSProperties = {
  fontSize: "15px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "center" as const,
};

const priceText: React.CSSProperties = {
  fontSize: "15px",
  color: "#1A1A1A",
  margin: "0",
  textAlign: "right" as const,
};

const totalsRow: React.CSSProperties = {
  marginBottom: "4px",
};

const totalsLabelCol: React.CSSProperties = {
  width: "75%",
  textAlign: "right" as const,
  paddingRight: "16px",
};

const totalsValueCol: React.CSSProperties = {
  width: "25%",
  textAlign: "right" as const,
};

const totalsLabel: React.CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  margin: "0",
  textAlign: "right" as const,
};

const totalsValue: React.CSSProperties = {
  fontSize: "14px",
  color: "#1A1A1A",
  margin: "0",
  textAlign: "right" as const,
};

const totalFinalRow: React.CSSProperties = {
  marginTop: "8px",
  paddingTop: "8px",
};

const totalFinalLabel: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0",
  textAlign: "right" as const,
};

const totalFinalValue: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "0",
  textAlign: "right" as const,
};

const addressSection: React.CSSProperties = {
  padding: "24px 40px",
};

const addressText: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0",
};

const supportSection: React.CSSProperties = {
  padding: "24px 40px",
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
  marginTop: "16px",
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
