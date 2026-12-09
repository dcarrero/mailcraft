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
  Heading,
  Row,
  Column,
} from "@react-email/components";

const NewsletterWeekly = () => {
  return (
    <Html>
      <Head />
      <Preview>Your weekly digest — top stories and insights curated for you</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Editorial Header */}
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
              <Column style={dateColumn}>
                <Text style={dateText}>Week of March 23, 2026</Text>
              </Column>
            </Row>
          </Section>

          <Section style={heroSection}>
            <Text style={issueLabel}>WEEKLY DIGEST</Text>
            <Heading style={heading}>This Week&apos;s Top Stories</Heading>
            <Text style={introParagraph}>
              Welcome back to your weekly roundup. We&apos;ve handpicked the most
              important stories, insights, and updates from the past seven days
              — all in one place.
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Article 1 */}
          <Section style={articleSection}>
            <Img
              src="https://via.placeholder.com/520x200/F3F4F6/4B4B4B?text=Featured+Article"
              width="520"
              height="200"
              alt="Featured article"
              style={articleImage}
            />
            <Text style={articleTag}>DESIGN</Text>
            <Heading as="h2" style={articleTitle}>
              The Future of Responsive Email Design
            </Heading>
            <Text style={articleExcerpt}>
              Email design is evolving rapidly. From dark mode support to
              interactive elements, we explore the trends shaping how brands
              communicate through email in 2026 and beyond.
            </Text>
            <Link href="https://example.com/blog/responsive-email" style={readMoreLink}>
              Read more →
            </Link>
          </Section>

          <Hr style={dividerInset} />

          {/* Article 2 */}
          <Section style={articleSection}>
            <Text style={articleTag}>PRODUCT</Text>
            <Heading as="h2" style={articleTitle}>
              5 Templates That Boost Open Rates by 40%
            </Heading>
            <Text style={articleExcerpt}>
              We analyzed thousands of email campaigns to find the template
              patterns that consistently outperform. Here are the five layouts
              every marketer should have in their toolkit.
            </Text>
            <Link href="https://example.com/blog/template-patterns" style={readMoreLink}>
              Read more →
            </Link>
          </Section>

          <Hr style={dividerInset} />

          {/* Article 3 */}
          <Section style={articleSection}>
            <Text style={articleTag}>TUTORIAL</Text>
            <Heading as="h2" style={articleTitle}>
              Building Accessible Emails from Scratch
            </Heading>
            <Text style={articleExcerpt}>
              Accessibility isn&apos;t optional — it&apos;s essential. Learn how to
              structure your email templates so they work beautifully for every
              subscriber, including those using screen readers.
            </Text>
            <Link href="https://example.com/blog/accessible-emails" style={readMoreLink}>
              Read more →
            </Link>
          </Section>

          <Hr style={divider} />

          {/* Social Links Footer */}
          <Section style={socialSection}>
            <Text style={socialLabel}>FOLLOW US</Text>
            <Row style={socialRow}>
              <Column style={socialColumn}>
                <Link href="https://twitter.com/mailcraft" style={socialLink}>
                  Twitter
                </Link>
              </Column>
              <Column style={socialColumn}>
                <Link href="https://linkedin.com/company/mailcraft" style={socialLink}>
                  LinkedIn
                </Link>
              </Column>
              <Column style={socialColumn}>
                <Link href="https://github.com/mailcraft" style={socialLink}>
                  GitHub
                </Link>
              </Column>
              <Column style={socialColumn}>
                <Link href="https://youtube.com/@mailcraft" style={socialLink}>
                  YouTube
                </Link>
              </Column>
            </Row>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              You&apos;re receiving this because you subscribed to the MailCraft
              weekly digest.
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

export default NewsletterWeekly;

export const metadata = {
  name: "Weekly Digest",
  slug: "newsletter-weekly",
  description:
    "Editorial-style weekly digest with featured articles, categorized sections, and social links footer.",
  category: "newsletter",
  tags: ["newsletter", "weekly", "digest", "editorial", "articles"],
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

const dateColumn: React.CSSProperties = {
  textAlign: "right" as const,
  verticalAlign: "middle",
};

const dateText: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "0",
};

const heroSection: React.CSSProperties = {
  padding: "0 40px 24px",
};

const issueLabel: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#E85D3A",
  letterSpacing: "1.5px",
  margin: "0 0 12px",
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

const articleSection: React.CSSProperties = {
  padding: "28px 40px",
};

const articleImage: React.CSSProperties = {
  display: "block",
  width: "100%",
  borderRadius: "6px",
  marginBottom: "16px",
};

const articleTag: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#E85D3A",
  letterSpacing: "1.5px",
  margin: "0 0 8px",
};

const articleTitle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "28px",
  margin: "0 0 10px",
};

const articleExcerpt: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0 0 12px",
};

const readMoreLink: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#E85D3A",
  textDecoration: "none",
};

const socialSection: React.CSSProperties = {
  padding: "28px 40px",
  textAlign: "center" as const,
};

const socialLabel: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#6B7280",
  letterSpacing: "1.5px",
  margin: "0 0 16px",
};

const socialRow: React.CSSProperties = {
  textAlign: "center" as const,
};

const socialColumn: React.CSSProperties = {
  textAlign: "center" as const,
  width: "25%",
};

const socialLink: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "#E85D3A",
  textDecoration: "none",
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
