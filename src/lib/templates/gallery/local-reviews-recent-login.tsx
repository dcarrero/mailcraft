import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Img,
  Link,
  Preview,
  Heading,
} from "@react-email/components";

const LocalReviewsRecentLogin = () => {
  return (
    <Html>
      <Head />
      <Preview>We noticed a recent login to your LocalReviews account</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/localreviews-logo.png"
              width="90"
              height="44"
              alt="LocalReviews"
            />
          </Section>

          {/* Main bordered section */}
          <Section style={borderedSection}>
            {/* Header image placeholder */}
            <Img
              src="/gallery/localreviews-header.png"
              width="620"
              height="200"
              alt="Security alert"
              style={headerImage}
            />

            {/* Greeting */}
            <Section style={contentPadding}>
              <Heading style={greeting}>Hi Sam,</Heading>

              <Text style={subheading}>
                We noticed a recent login to your LocalReviews account.
              </Text>

              {/* Login details */}
              <Section style={detailsSection}>
                <Text style={detailLine}>
                  <Text style={detailLabel}>Time: </Text>
                  September 7, 2022, 10:58 AM (PDT)
                </Text>
                <Text style={detailLine}>
                  <Text style={detailLabel}>Device: </Text>
                  Web browser on desktop
                </Text>
                <Text style={detailLine}>
                  <Text style={detailLabel}>Location: </Text>
                  Upland, California
                </Text>
                <Text style={detailNote}>
                  *Approximate geographic location based on IP address:
                  203.0.113.42
                </Text>
              </Section>

              {/* Reassurance text */}
              <Text style={paragraph}>
                If this was you, there&apos;s nothing else you need to do.
              </Text>
              <Text style={paragraph}>
                If this wasn&apos;t you or if you have additional questions, please
                see our support page.
              </Text>

              {/* CTA Button */}
              <Section style={ctaSection}>
                <Button
                  style={ctaButton}
                  href="https://localreviews.example/support"
                >
                  Learn More
                </Button>
              </Section>
            </Section>
          </Section>

          {/* Footer image placeholder */}
          <Section style={footerImageSection}>
            <Img
              src="/gallery/localreviews-footer.png"
              width="620"
              height="60"
              alt="LocalReviews footer"
              style={footerImage}
            />
          </Section>

          {/* Copyright */}
          <Section style={copyrightSection}>
            <Text style={copyrightText}>
              Copyright © 2022 LocalReviews Inc, 123 Example Street, Anytown,
              CA 90000.{" "}
              <Link href="https://localreviews.example/tos" style={footerLink}>
                Terms of Service
              </Link>
              {" | "}
              <Link
                href="https://localreviews.example/tos/privacy_policy"
                style={footerLink}
              >
                Privacy Policy
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default LocalReviewsRecentLogin;

export const metadata = {
  name: "Local Reviews Recent Login",
  slug: "local-reviews-recent-login",
  description:
    "Security notification email from a fictional local reviews app alerting users of a recent login with device, location, and time details.",
  category: "notification" as const,
  tags: ["notification", "security", "login", "reviews"],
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

const logoSection: React.CSSProperties = {
  padding: "32px 0 24px",
  textAlign: "center" as const,
};

const borderedSection: React.CSSProperties = {
  border: "1px solid #e0e0e0",
  borderRadius: "4px",
  overflow: "hidden",
  margin: "0 0 24px",
};

const headerImage: React.CSSProperties = {
  display: "block",
  width: "100%",
};

const contentPadding: React.CSSProperties = {
  padding: "32px 40px",
};

const greeting: React.CSSProperties = {
  fontSize: "32px",
  fontWeight: 700,
  color: "#2b2b2b",
  margin: "0 0 16px",
  textAlign: "center" as const,
};

const subheading: React.CSSProperties = {
  fontSize: "26px",
  lineHeight: "34px",
  color: "#2b2b2b",
  fontWeight: 400,
  margin: "0 0 24px",
  textAlign: "center" as const,
};

const detailsSection: React.CSSProperties = {
  padding: "0 0 16px",
};

const detailLine: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "26px",
  color: "#474747",
  margin: "0",
};

const detailLabel: React.CSSProperties = {
  fontWeight: 700,
  color: "#2b2b2b",
  display: "inline",
  fontSize: "15px",
};

const detailNote: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#888888",
  margin: "8px 0 0",
  fontStyle: "italic" as const,
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#474747",
  margin: "0 0 12px",
};

const ctaSection: React.CSSProperties = {
  textAlign: "center" as const,
  padding: "16px 0 8px",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#b45309",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 700,
  padding: "14px 32px",
  borderRadius: "4px",
  textDecoration: "none",
  display: "inline-block",
};

const footerImageSection: React.CSSProperties = {
  textAlign: "center" as const,
  padding: "0 0 16px",
};

const footerImage: React.CSSProperties = {
  display: "block",
  width: "100%",
};

const copyrightSection: React.CSSProperties = {
  padding: "0 0 32px",
  textAlign: "center" as const,
};

const copyrightText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#999999",
  margin: "0",
};

const footerLink: React.CSSProperties = {
  color: "#999999",
  textDecoration: "underline",
};
