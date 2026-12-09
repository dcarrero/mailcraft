import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
  Preview,
  Heading,
} from "@react-email/components";

const MinimalTextOnly = () => {
  return (
    <Html>
      <Head />
      <Preview>A quick update from our founder on what&apos;s next</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Content */}
          <Section style={contentSection}>
            <Heading style={heading}>A quick note from me</Heading>

            <Text style={paragraph}>Hi there,</Text>

            <Text style={paragraph}>
              I wanted to take a moment to share some thoughts on where we&apos;re
              heading. It&apos;s been an incredible quarter — we&apos;ve welcomed over
              12,000 new users, shipped 3 major features, and crossed a
              milestone I honestly didn&apos;t expect this soon.
            </Text>

            <Text style={paragraph}>
              But numbers aside, what excites me most is the feedback. The
              emails you send us, the feature requests that show you&apos;re
              genuinely building with this tool every day — that&apos;s what keeps
              this team going.
            </Text>

            <Text style={paragraph}>
              Here&apos;s what&apos;s coming next: we&apos;re doubling down on performance.
              The editor will be noticeably faster by next month. We&apos;re also
              rethinking how templates work — expect a more flexible system
              that adapts to your workflow, not the other way around.
            </Text>

            <Text style={paragraph}>
              We&apos;re a small team doing big things. And honestly, it wouldn&apos;t
              be possible without you.
            </Text>

            <Text style={paragraph}>
              Thank you for being here.
            </Text>

            <Text style={signature}>
              — Sarah Chen
            </Text>
            <Text style={signatureRole}>
              Founder & CEO, ACME
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              <Link href="https://example.com" style={footerLink}>
                Website
              </Link>
              {"  ·  "}
              <Link href="https://twitter.com/example" style={footerLink}>
                Twitter
              </Link>
              {"  ·  "}
              <Link href="https://example.com/blog" style={footerLink}>
                Blog
              </Link>
            </Text>
            <Text style={footerMuted}>
              You&apos;re receiving this because you signed up for ACME.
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

export default MinimalTextOnly;

export const metadata = {
  name: "Text Only",
  slug: "minimal-text-only",
  description:
    "Plain text style email with no images or heavy formatting. Clean paragraphs with a founder update feel and signature.",
  category: "minimal" as const,
  tags: ["minimal", "text", "founder", "update", "personal"],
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
  padding: "40px 40px 32px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "32px",
  margin: "0 0 28px",
};

const paragraph: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "28px",
  color: "#4B4B4B",
  margin: "0 0 20px",
};

const signature: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "24px",
  color: "#1A1A1A",
  fontWeight: 700,
  margin: "28px 0 4px",
};

const signatureRole: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "20px",
  color: "#6B7280",
  margin: "0",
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
  textDecoration: "none",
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
