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

const MarketingEvent = () => {
  return (
    <Html>
      <Head />
      <Preview>You&apos;re invited: Design Systems Summit — April 15, 2026</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Text style={brandName}>ACME EVENTS</Text>
          </Section>

          {/* Hero */}
          <Section style={heroSection}>
            <Text style={eyebrow}>YOU&apos;RE INVITED</Text>
            <Heading style={heading}>Design Systems Summit 2026</Heading>
            <Text style={tagline}>
              A full-day conference on building scalable, consistent design
              systems for modern product teams.
            </Text>
          </Section>

          {/* Event Details */}
          <Section style={detailsSection}>
            <div style={detailsBox}>
              <Row style={detailRow}>
                <Column style={detailIconCol}>
                  <Text style={detailIcon}>📅</Text>
                </Column>
                <Column style={detailTextCol}>
                  <Text style={detailLabel}>Date</Text>
                  <Text style={detailValue}>Wednesday, April 15, 2026</Text>
                </Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailIconCol}>
                  <Text style={detailIcon}>🕐</Text>
                </Column>
                <Column style={detailTextCol}>
                  <Text style={detailLabel}>Time</Text>
                  <Text style={detailValue}>9:00 AM — 5:00 PM (PST)</Text>
                </Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailIconCol}>
                  <Text style={detailIcon}>📍</Text>
                </Column>
                <Column style={detailTextCol}>
                  <Text style={detailLabel}>Location</Text>
                  <Text style={detailValue}>
                    The Innovation Center, 450 Market St, San Francisco, CA
                  </Text>
                </Column>
              </Row>

              <Row style={detailRowLast}>
                <Column style={detailIconCol}>
                  <Text style={detailIcon}>💻</Text>
                </Column>
                <Column style={detailTextCol}>
                  <Text style={detailLabel}>Format</Text>
                  <Text style={detailValue}>In-person + livestream</Text>
                </Column>
              </Row>
            </div>
          </Section>

          {/* Speaker */}
          <Section style={speakerSection}>
            <Heading as="h2" style={subheading}>
              Featured Speaker
            </Heading>
            <Row>
              <Column style={avatarCol}>
                <div style={avatarPlaceholder}>
                  <Text style={avatarInitials}>JD</Text>
                </div>
              </Column>
              <Column style={speakerInfo}>
                <Text style={speakerName}>Jane Doe</Text>
                <Text style={speakerRole}>
                  VP of Design, TechCorp
                </Text>
                <Text style={speakerBio}>
                  Leading the design systems revolution at TechCorp. Previously
                  at Google and Airbnb. Author of &quot;Systematic Design.&quot;
                </Text>
              </Column>
            </Row>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/rsvp">
              RSVP Now
            </Button>
            <Text style={ctaSubtext}>
              <Link href="https://example.com/add-to-calendar" style={calendarLink}>
                + Add to calendar
              </Link>
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Can&apos;t make it?{" "}
              <Link href="https://example.com/recordings" style={footerLink}>
                Sign up for the recording
              </Link>
              .
            </Text>
            <Text style={footerMuted}>
              © 2026 ACME Events. All rights reserved.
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

export default MarketingEvent;

export const metadata = {
  name: "Event Invitation",
  slug: "marketing-event",
  description:
    "Event invitation email with date, time, location, speaker info, RSVP button, and add-to-calendar link.",
  category: "marketing" as const,
  tags: ["marketing", "event", "invitation", "conference", "rsvp"],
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
  fontSize: "28px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "36px",
  margin: "0 0 16px",
};

const tagline: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#4B4B4B",
  margin: "0",
};

const detailsSection: React.CSSProperties = {
  padding: "0 40px 8px",
};

const detailsBox: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  borderRadius: "8px",
  padding: "24px",
  border: "1px solid #E5E5E3",
};

const detailRow: React.CSSProperties = {
  marginBottom: "16px",
};

const detailRowLast: React.CSSProperties = {
  marginBottom: "0",
};

const detailIconCol: React.CSSProperties = {
  width: "36px",
  verticalAlign: "top",
};

const detailIcon: React.CSSProperties = {
  fontSize: "18px",
  margin: "0",
  lineHeight: "22px",
};

const detailTextCol: React.CSSProperties = {
  verticalAlign: "top",
};

const detailLabel: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#6B7280",
  margin: "0 0 2px",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
};

const detailValue: React.CSSProperties = {
  fontSize: "15px",
  color: "#1A1A1A",
  margin: "0",
  lineHeight: "22px",
};

const speakerSection: React.CSSProperties = {
  padding: "24px 40px 8px",
};

const subheading: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "24px",
  margin: "0 0 20px",
};

const avatarCol: React.CSSProperties = {
  width: "56px",
  verticalAlign: "top",
};

const avatarPlaceholder: React.CSSProperties = {
  width: "48px",
  height: "48px",
  borderRadius: "24px",
  backgroundColor: "#E85D3A",
  textAlign: "center" as const,
  lineHeight: "48px",
};

const avatarInitials: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
  color: "#FFFFFF",
  margin: "0",
  lineHeight: "48px",
};

const speakerInfo: React.CSSProperties = {
  verticalAlign: "top",
  paddingLeft: "4px",
};

const speakerName: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 2px",
};

const speakerRole: React.CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  margin: "0 0 8px",
};

const speakerBio: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#4B4B4B",
  margin: "0",
};

const ctaSection: React.CSSProperties = {
  padding: "28px 40px 32px",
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

const ctaSubtext: React.CSSProperties = {
  margin: "14px 0 0",
};

const calendarLink: React.CSSProperties = {
  fontSize: "14px",
  color: "#E85D3A",
  textDecoration: "underline",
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
