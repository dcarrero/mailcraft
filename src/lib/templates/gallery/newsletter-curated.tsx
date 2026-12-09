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

const NewsletterCurated = () => {
  return (
    <Html>
      <Head />
      <Preview>5 links worth your time this week — curated by MailCraft</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Row>
              <Column>
                <Img
                  src="https://via.placeholder.com/140x40/E85D3A/FFFFFF?text=MailCraft"
                  width="140"
                  height="40"
                  alt="MailCraft"
                  style={logo}
                />
              </Column>
              <Column style={issueColumn}>
                <Text style={issueText}>Issue #42</Text>
              </Column>
            </Row>
          </Section>

          <Section style={heroSection}>
            <Heading style={heading}>5 Links Worth Your Time</Heading>
            <Text style={introParagraph}>
              A curated selection of the best reads on email design,
              development, and marketing — handpicked so you don&apos;t have to
              scroll through the noise.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Link 1 */}
          <Section style={linkSection}>
            <Row>
              <Column style={numberColumn}>
                <Text style={numberText}>01</Text>
              </Column>
              <Column style={linkContentColumn}>
                <Link
                  href="https://example.com/email-design-systems"
                  style={linkTitle}
                >
                  Building a Design System for Email
                </Link>
                <Text style={linkSource}>Smashing Magazine</Text>
                <Text style={linkDescription}>
                  A practical guide to creating reusable components and tokens
                  that keep your email templates consistent across campaigns.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={dividerLight} />

          {/* Link 2 */}
          <Section style={linkSection}>
            <Row>
              <Column style={numberColumn}>
                <Text style={numberText}>02</Text>
              </Column>
              <Column style={linkContentColumn}>
                <Link
                  href="https://example.com/accessibility-emails"
                  style={linkTitle}
                >
                  The State of Email Accessibility in 2026
                </Link>
                <Text style={linkSource}>Email on Acid</Text>
                <Text style={linkDescription}>
                  New data on screen reader usage in email clients and
                  actionable patterns for inclusive template design.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={dividerLight} />

          {/* Link 3 */}
          <Section style={linkSection}>
            <Row>
              <Column style={numberColumn}>
                <Text style={numberText}>03</Text>
              </Column>
              <Column style={linkContentColumn}>
                <Link
                  href="https://example.com/react-email-patterns"
                  style={linkTitle}
                >
                  Advanced React Email Patterns You Should Know
                </Link>
                <Text style={linkSource}>Dev.to</Text>
                <Text style={linkDescription}>
                  Conditional rendering, dynamic data, and reusable layouts —
                  patterns that scale from transactional to marketing emails.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={dividerLight} />

          {/* Link 4 */}
          <Section style={linkSection}>
            <Row>
              <Column style={numberColumn}>
                <Text style={numberText}>04</Text>
              </Column>
              <Column style={linkContentColumn}>
                <Link
                  href="https://example.com/dark-mode-email"
                  style={linkTitle}
                >
                  Dark Mode Email: What Actually Works
                </Link>
                <Text style={linkSource}>Litmus Blog</Text>
                <Text style={linkDescription}>
                  Stop guessing. A tested breakdown of dark mode rendering
                  quirks across Gmail, Apple Mail, and Outlook with fixes.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={dividerLight} />

          {/* Link 5 */}
          <Section style={linkSection}>
            <Row>
              <Column style={numberColumn}>
                <Text style={numberText}>05</Text>
              </Column>
              <Column style={linkContentColumn}>
                <Link
                  href="https://example.com/deliverability-checklist"
                  style={linkTitle}
                >
                  The 2026 Email Deliverability Checklist
                </Link>
                <Text style={linkSource}>Postmark</Text>
                <Text style={linkDescription}>
                  SPF, DKIM, DMARC, BIMI, and the new requirements from Google
                  and Yahoo — everything in one checklist you can audit today.
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* CTA */}
          <Section style={ctaSection}>
            <Text style={ctaText}>
              Enjoyed this issue? Share it with a colleague who cares about
              email.
            </Text>
            <Button style={ctaButton} href="https://example.com/newsletter/subscribe">
              Share this newsletter
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Curated with care by the MailCraft team.
            </Text>
            <Text style={footerText}>
              <Link href="https://example.com/preferences" style={footerLink}>
                Manage preferences
              </Link>
              {" · "}
              <Link href="https://example.com/unsubscribe" style={footerLink}>
                Unsubscribe
              </Link>
              {" · "}
              <Link href="https://example.com/newsletter/archive" style={footerLink}>
                View archive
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

export default NewsletterCurated;

export const metadata = {
  name: "Curated Links",
  slug: "newsletter-curated",
  description:
    "Clean, scannable curated links newsletter with numbered entries, source attribution, and one-line descriptions.",
  category: "newsletter",
  tags: ["newsletter", "curated", "links", "digest", "minimal"],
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
  padding: "32px 40px 24px",
};

const logo: React.CSSProperties = {
  display: "block",
};

const issueColumn: React.CSSProperties = {
  textAlign: "right" as const,
  verticalAlign: "middle",
};

const issueText: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 600,
  color: "#6B7280",
  margin: "0",
};

const heroSection: React.CSSProperties = {
  padding: "0 40px 24px",
};

const heading: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "36px",
  margin: "0 0 12px",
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

const dividerLight: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "0 40px 0 100px",
};

const linkSection: React.CSSProperties = {
  padding: "24px 40px",
};

const numberColumn: React.CSSProperties = {
  width: "48px",
  verticalAlign: "top",
  paddingTop: "2px",
};

const numberText: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#E85D3A",
  margin: "0",
  lineHeight: "28px",
};

const linkContentColumn: React.CSSProperties = {
  paddingLeft: "12px",
  verticalAlign: "top",
};

const linkTitle: React.CSSProperties = {
  fontSize: "17px",
  fontWeight: 700,
  color: "#1A1A1A",
  textDecoration: "none",
  lineHeight: "24px",
};

const linkSource: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 600,
  color: "#E85D3A",
  margin: "4px 0 8px",
  letterSpacing: "0.3px",
};

const linkDescription: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const ctaSection: React.CSSProperties = {
  padding: "28px 40px",
  textAlign: "center" as const,
};

const ctaText: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0 0 16px",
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
