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
} from "@react-email/components";

const DevCommunityTips = () => {
  return (
    <Html>
      <Head />
      <Preview>Find what you want, faster — Tips for searching on DevAnswers</Preview>
      <Body style={body}>
        {/* Logo header */}
        <Container style={outerContainer}>
          <Section style={logoHeader}>
            <Img
              src="/gallery/devanswers-logo.png"
              width="146"
              height="36"
              alt="DevAnswers"
            />
          </Section>
        </Container>

        {/* Main white container */}
        <Container style={mainContainer}>
          {/* Dark blue banner */}
          <Section style={banner}>
            <Heading style={bannerHeading}>
              Find what you want, faster
            </Heading>
            <Text style={bannerSubtext}>
              Tips and tricks for searching on DevAnswers
            </Text>
            <Img
              src="/gallery/devanswers-header.png"
              width="200"
              height="80"
              alt="Search illustration"
              style={bannerImage}
            />
          </Section>

          {/* Content section */}
          <Section style={contentSection}>
            <Heading as="h2" style={contentHeading}>
              Searching for solutions
            </Heading>
            <Text style={paragraph}>
              With millions of questions on DevAnswers, it&apos;s possible
              that someone has already asked a question similar to yours. Save
              time by searching for your question before asking it.
            </Text>

            <Hr style={contentDivider} />

            <Heading as="h2" style={contentHeading}>
              Use the search bar at the top of the page
            </Heading>
            <Text style={paragraph}>
              Here are a few tips for getting better search results:
            </Text>

            <Text style={bulletItem}>
              <Text style={bulletPoint}>•</Text>{" "}
              <strong>Use quotes for exact phrases.</strong> Search{" "}
              <Text style={codeInline}>&quot;exact phrase&quot;</Text> to find posts
              containing that exact set of words.
            </Text>
            <Text style={bulletItem}>
              <Text style={bulletPoint}>•</Text>{" "}
              <strong>Search within specific tags.</strong> Use{" "}
              <Text style={codeInline}>[tag]</Text> to narrow results to a
              particular technology, like{" "}
              <Text style={codeInline}>[javascript]</Text> or{" "}
              <Text style={codeInline}>[python]</Text>.
            </Text>
            <Text style={bulletItem}>
              <Text style={bulletPoint}>•</Text>{" "}
              <strong>Combine keywords with tags.</strong> Try{" "}
              <Text style={codeInline}>[react] useEffect cleanup</Text> to get
              highly targeted results.
            </Text>

            <Text style={paragraph}>
              You can also use advanced search operators like{" "}
              <Text style={codeInline}>user:mine</Text> to search your own
              posts, <Text style={codeInline}>is:answer</Text> to show only
              answers, and <Text style={codeInline}>score:3</Text> to filter by
              vote count.
            </Text>

            <Hr style={contentDivider} />

            <Heading as="h2" style={contentHeading}>
              Take a break and explore
            </Heading>
            <Text style={paragraph}>
              Sometimes the best way to find what you need is to step back and
              browse. Explore popular tags, check out the newest questions, or
              read through community-curated collections.
            </Text>

            <Section style={ctaSection}>
              <Button
                style={ctaButton}
                href="https://devanswers.example/questions"
              >
                I need a break
              </Button>
            </Section>
          </Section>
        </Container>

        {/* Footer outside container */}
        <Container style={footerContainer}>
          <Section style={footerSection}>
            <Text style={footerLinks}>
              <Link
                href="https://devanswers.example/email/settings"
                style={footerLink}
              >
                Unsubscribe
              </Link>
              {" · "}
              <Link
                href="https://devanswers.example/users/preferences"
                style={footerLink}
              >
                Email settings
              </Link>
              {" · "}
              <Link
                href="https://devanswers.example/contact"
                style={footerLink}
              >
                Contact us
              </Link>
              {" · "}
              <Link
                href="https://devanswers.example/legal/privacy-policy"
                style={footerLink}
              >
                Privacy
              </Link>
            </Text>
            <Section style={footerLogoSection}>
              <Img
                src="/gallery/devanswers-icon.png"
                width="32"
                height="37"
                alt="DevAnswers"
              />
            </Section>
            <Text style={footerAddress}>
              DevAnswers, 123 Example Street, Anytown, NY 10000
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default DevCommunityTips;

export const metadata = {
  name: "Dev Community Tips",
  slug: "dev-community-tips",
  description:
    "Newsletter email from a fictional developer Q&A community with search tips, dark banner, bullet points, and CTA button.",
  category: "newsletter" as const,
  tags: ["newsletter", "tips", "developer", "community"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#f3f3f5",
  fontFamily:
    'Arial, "Helvetica Neue", Helvetica, sans-serif',
  margin: 0,
  padding: 0,
};

const outerContainer: React.CSSProperties = {
  maxWidth: "680px",
  margin: "0 auto",
  padding: "20px 0 0",
};

const logoHeader: React.CSSProperties = {
  backgroundColor: "#e8e6e6",
  padding: "20px 32px",
  borderRadius: "8px 8px 0 0",
};

const mainContainer: React.CSSProperties = {
  maxWidth: "680px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  overflow: "hidden",
};

const banner: React.CSSProperties = {
  backgroundColor: "#2b2d6e",
  padding: "40px 32px",
  textAlign: "center" as const,
};

const bannerHeading: React.CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#ffffff",
  margin: "0 0 8px",
  lineHeight: "36px",
};

const bannerSubtext: React.CSSProperties = {
  fontSize: "16px",
  color: "#b4b3d8",
  margin: "0 0 24px",
  lineHeight: "24px",
};

const bannerImage: React.CSSProperties = {
  margin: "0 auto",
};

const contentSection: React.CSSProperties = {
  padding: "32px 40px",
};

const contentHeading: React.CSSProperties = {
  fontSize: "21px",
  fontWeight: 700,
  color: "#242629",
  margin: "0 0 12px",
  lineHeight: "28px",
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#3b4045",
  margin: "0 0 16px",
};

const contentDivider: React.CSSProperties = {
  borderColor: "#e4e6e8",
  margin: "24px 0",
};

const bulletItem: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#3b4045",
  margin: "0 0 10px",
  paddingLeft: "8px",
};

const bulletPoint: React.CSSProperties = {
  display: "inline",
  color: "#4f46e5",
  fontWeight: 700,
};

const codeInline: React.CSSProperties = {
  display: "inline",
  backgroundColor: "#f1f2f3",
  padding: "2px 6px",
  borderRadius: "3px",
  fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace',
  fontSize: "13px",
  color: "#242629",
};

const ctaSection: React.CSSProperties = {
  textAlign: "center" as const,
  padding: "8px 0 0",
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#4f46e5",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 700,
  padding: "12px 24px",
  borderRadius: "4px",
  textDecoration: "none",
  display: "inline-block",
};

const footerContainer: React.CSSProperties = {
  maxWidth: "680px",
  margin: "0 auto",
  padding: "24px 0 32px",
};

const footerSection: React.CSSProperties = {
  textAlign: "center" as const,
};

const footerLinks: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#9199a1",
  margin: "0 0 16px",
};

const footerLink: React.CSSProperties = {
  color: "#9199a1",
  textDecoration: "underline",
};

const footerLogoSection: React.CSSProperties = {
  padding: "0 0 12px",
  textAlign: "center" as const,
};

const footerAddress: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#9199a1",
  margin: "0",
};
