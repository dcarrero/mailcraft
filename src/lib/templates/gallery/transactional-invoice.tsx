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

const TransactionalInvoice = () => {
  return (
    <Html>
      <Head />
      <Preview>Invoice #INV-2026-0042 — $264.00 paid</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Row>
              <Column>
                <Heading style={heading}>Invoice</Heading>
              </Column>
              <Column style={{ textAlign: "right" as const, verticalAlign: "bottom" }}>
                <Text style={paidBadge}>Paid</Text>
              </Column>
            </Row>
          </Section>

          {/* Invoice Details */}
          <Section style={detailsSection}>
            <Row>
              <Column style={detailCol}>
                <Text style={labelText}>Invoice Number</Text>
                <Text style={valueText}>#INV-2026-0042</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={labelText}>Date Issued</Text>
                <Text style={valueText}>March 26, 2026</Text>
              </Column>
              <Column style={detailCol}>
                <Text style={labelText}>Due Date</Text>
                <Text style={valueText}>April 25, 2026</Text>
              </Column>
            </Row>
          </Section>

          {/* Bill To */}
          <Section style={billToSection}>
            <Row>
              <Column>
                <Text style={labelText}>Bill To</Text>
                <Text style={billToName}>Acme Corporation</Text>
                <Text style={billToAddress}>
                  Jane Smith
                  <br />
                  1234 Elm Street
                  <br />
                  San Francisco, CA 94102
                </Text>
              </Column>
              <Column style={{ textAlign: "right" as const }}>
                <Text style={labelText}>From</Text>
                <Text style={billToName}>MailCraft Inc.</Text>
                <Text style={billToAddress}>
                  100 Market Street
                  <br />
                  Suite 400
                  <br />
                  San Francisco, CA 94105
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Line Items Table */}
          <Section style={tableSection}>
            {/* Table Header */}
            <Row style={tableHeaderRow}>
              <Column style={descriptionHeaderCol}>
                <Text style={tableHeaderText}>Description</Text>
              </Column>
              <Column style={qtyHeaderCol}>
                <Text style={{ ...tableHeaderText, textAlign: "center" as const }}>
                  Qty
                </Text>
              </Column>
              <Column style={rateHeaderCol}>
                <Text style={{ ...tableHeaderText, textAlign: "right" as const }}>
                  Rate
                </Text>
              </Column>
              <Column style={amountHeaderCol}>
                <Text style={{ ...tableHeaderText, textAlign: "right" as const }}>
                  Amount
                </Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Line Item 1 */}
            <Row style={lineItemRow}>
              <Column style={descriptionCol}>
                <Text style={itemTitle}>Pro Plan — Monthly</Text>
                <Text style={itemSubtitle}>March 2026</Text>
              </Column>
              <Column style={qtyCol}>
                <Text style={cellText}>2</Text>
              </Column>
              <Column style={rateCol}>
                <Text style={cellTextRight}>$12.00</Text>
              </Column>
              <Column style={amountCol}>
                <Text style={cellTextRight}>$24.00</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Line Item 2 */}
            <Row style={lineItemRow}>
              <Column style={descriptionCol}>
                <Text style={itemTitle}>Team Plan — Monthly</Text>
                <Text style={itemSubtitle}>March 2026 (4 seats)</Text>
              </Column>
              <Column style={qtyCol}>
                <Text style={cellText}>4</Text>
              </Column>
              <Column style={rateCol}>
                <Text style={cellTextRight}>$25.00</Text>
              </Column>
              <Column style={amountCol}>
                <Text style={cellTextRight}>$100.00</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Line Item 3 */}
            <Row style={lineItemRow}>
              <Column style={descriptionCol}>
                <Text style={itemTitle}>Custom Domain Add-on</Text>
                <Text style={itemSubtitle}>March 2026</Text>
              </Column>
              <Column style={qtyCol}>
                <Text style={cellText}>2</Text>
              </Column>
              <Column style={rateCol}>
                <Text style={cellTextRight}>$10.00</Text>
              </Column>
              <Column style={amountCol}>
                <Text style={cellTextRight}>$20.00</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Subtotal */}
            <Row style={totalsRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalsLabel}>Subtotal</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalsValue}>$144.00</Text>
              </Column>
            </Row>

            {/* Tax */}
            <Row style={totalsRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalsLabel}>Tax (10%)</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalsValue}>$14.40</Text>
              </Column>
            </Row>

            {/* Discount */}
            <Row style={totalsRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalsLabel}>Annual Discount (−15%)</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={discountValue}>−$21.60</Text>
              </Column>
            </Row>

            <Hr style={tableDivider} />

            {/* Total */}
            <Row style={totalFinalRow}>
              <Column style={totalsLabelCol}>
                <Text style={totalFinalLabel}>Total</Text>
              </Column>
              <Column style={totalsValueCol}>
                <Text style={totalFinalValue}>$136.80</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Payment Status */}
          <Section style={paymentStatusSection}>
            <Row>
              <Column style={paymentInfoCol}>
                <Text style={labelText}>Payment Method</Text>
                <Text style={paymentMethodText}>Visa ending in 4242</Text>
              </Column>
              <Column style={paymentStatusCol}>
                <Text style={labelText}>Status</Text>
                <Text style={paidStatusBadge}>Paid on March 26, 2026</Text>
              </Column>
            </Row>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button
              style={ctaButton}
              href="https://app.example.com/billing/invoices/INV-2026-0042"
            >
              View invoice
            </Button>
            <Text style={downloadNote}>
              You can also{" "}
              <Link
                href="https://app.example.com/billing/invoices/INV-2026-0042/pdf"
                style={inlineLink}
              >
                download a PDF copy
              </Link>{" "}
              for your records.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Questions about this invoice? Contact us at{" "}
              <Link href="mailto:billing@example.com" style={footerLink}>
                billing@example.com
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

export default TransactionalInvoice;

export const metadata = {
  name: "Invoice",
  slug: "transactional-invoice",
  description:
    "Professional invoice email with line items table, totals, payment status badge, and download link.",
  category: "transactional",
  tags: ["transactional", "invoice", "billing", "payment", "finance"],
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
  margin: "0",
};

const paidBadge: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#DCFCE7",
  color: "#16A34A",
  fontSize: "13px",
  fontWeight: 700,
  padding: "4px 12px",
  borderRadius: "12px",
  margin: "0",
  textAlign: "center" as const,
};

const detailsSection: React.CSSProperties = {
  padding: "8px 40px 24px",
};

const detailCol: React.CSSProperties = {
  verticalAlign: "top",
};

const labelText: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 4px",
};

const valueText: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0",
};

const billToSection: React.CSSProperties = {
  padding: "0 40px 24px",
};

const billToName: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 4px",
};

const billToAddress: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px",
};

const tableSection: React.CSSProperties = {
  padding: "24px 40px",
};

const tableHeaderRow: React.CSSProperties = {
  marginBottom: "0",
};

const tableHeaderText: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0",
};

const descriptionHeaderCol: React.CSSProperties = {
  width: "45%",
};

const qtyHeaderCol: React.CSSProperties = {
  width: "10%",
  textAlign: "center" as const,
};

const rateHeaderCol: React.CSSProperties = {
  width: "20%",
  textAlign: "right" as const,
};

const amountHeaderCol: React.CSSProperties = {
  width: "25%",
  textAlign: "right" as const,
};

const tableDivider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "10px 0",
};

const lineItemRow: React.CSSProperties = {
  marginBottom: "0",
};

const descriptionCol: React.CSSProperties = {
  width: "45%",
  verticalAlign: "top",
};

const qtyCol: React.CSSProperties = {
  width: "10%",
  textAlign: "center" as const,
  verticalAlign: "top",
};

const rateCol: React.CSSProperties = {
  width: "20%",
  textAlign: "right" as const,
  verticalAlign: "top",
};

const amountCol: React.CSSProperties = {
  width: "25%",
  textAlign: "right" as const,
  verticalAlign: "top",
};

const itemTitle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 2px",
};

const itemSubtitle: React.CSSProperties = {
  fontSize: "12px",
  color: "#6B7280",
  margin: "0",
};

const cellText: React.CSSProperties = {
  fontSize: "14px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "center" as const,
};

const cellTextRight: React.CSSProperties = {
  fontSize: "14px",
  color: "#4B4B4B",
  margin: "0",
  textAlign: "right" as const,
};

const totalsRow: React.CSSProperties = {
  marginBottom: "2px",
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

const discountValue: React.CSSProperties = {
  fontSize: "14px",
  color: "#16A34A",
  margin: "0",
  textAlign: "right" as const,
};

const totalFinalRow: React.CSSProperties = {
  marginTop: "4px",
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

const paymentStatusSection: React.CSSProperties = {
  padding: "24px 40px",
};

const paymentInfoCol: React.CSSProperties = {
  verticalAlign: "top",
};

const paymentStatusCol: React.CSSProperties = {
  textAlign: "right" as const,
  verticalAlign: "top",
};

const paymentMethodText: React.CSSProperties = {
  fontSize: "14px",
  color: "#1A1A1A",
  margin: "0",
};

const paidStatusBadge: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 700,
  color: "#16A34A",
  margin: "0",
};

const ctaSection: React.CSSProperties = {
  padding: "8px 40px 24px",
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

const downloadNote: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#6B7280",
  margin: "12px 0 0",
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
