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

const NotificationComment = () => {
  return (
    <Html>
      <Head />
      <Preview>Alex Rivera commented on your post: &quot;Great insights on...&quot;</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Header */}
          <Section style={headerSection}>
            <Text style={brandName}>ACME</Text>
          </Section>

          {/* Notification Title */}
          <Section style={titleSection}>
            <Heading style={heading}>New comment on your post</Heading>
          </Section>

          {/* Comment Card */}
          <Section style={commentSection}>
            <div style={commentCard}>
              {/* Commenter Info */}
              <Row style={commenterRow}>
                <Column style={avatarCol}>
                  <div style={avatarPlaceholder}>
                    <Text style={avatarInitials}>AR</Text>
                  </div>
                </Column>
                <Column style={commenterInfo}>
                  <Text style={commenterName}>Alex Rivera</Text>
                  <Text style={commentTime}>2 minutes ago</Text>
                </Column>
              </Row>

              {/* Comment Preview */}
              <Text style={commentPreview}>
                &quot;Great insights on the design token architecture! I&apos;ve been
                thinking about a similar approach for our component library.
                Have you considered using CSS custom properties as the
                runtime layer instead of...&quot;
              </Text>
            </div>
          </Section>

          {/* Post Reference */}
          <Section style={postRefSection}>
            <Text style={postRefLabel}>In reply to:</Text>
            <div style={postRefBox}>
              <Text style={postRefTitle}>
                Building Scalable Design Systems in 2026
              </Text>
              <Text style={postRefMeta}>Published 3 days ago &middot; 24 comments</Text>
            </div>
          </Section>

          {/* CTA */}
          <Section style={ctaSection}>
            <Button style={ctaButton} href="https://example.com/post/123#comment-456">
              View Comment
            </Button>
            <Text style={ctaSubtext}>
              <Link href="https://example.com/post/123#comment-456" style={replyLink}>
                Reply directly
              </Link>
            </Text>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Section style={footerSection}>
            <Text style={footerText}>
              Don&apos;t want comment notifications?{" "}
              <Link href="https://example.com/settings/notifications" style={footerLink}>
                Update your preferences
              </Link>
            </Text>
            <Text style={footerMuted}>
              © 2026 ACME. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default NotificationComment;

export const metadata = {
  name: "Comment Notification",
  slug: "notification-comment",
  description:
    "Comment notification with avatar, commenter name, comment preview snippet, and view/reply actions.",
  category: "notification" as const,
  tags: ["notification", "comment", "social", "engagement", "transactional"],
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

const titleSection: React.CSSProperties = {
  padding: "28px 40px 8px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1A1A1A",
  lineHeight: "32px",
  margin: "0",
};

const commentSection: React.CSSProperties = {
  padding: "16px 40px 8px",
};

const commentCard: React.CSSProperties = {
  backgroundColor: "#FAFAF8",
  borderRadius: "8px",
  padding: "20px 24px",
  border: "1px solid #E5E5E3",
};

const commenterRow: React.CSSProperties = {
  marginBottom: "12px",
};

const avatarCol: React.CSSProperties = {
  width: "44px",
  verticalAlign: "middle",
};

const avatarPlaceholder: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "18px",
  backgroundColor: "#E85D3A",
  textAlign: "center" as const,
  lineHeight: "36px",
};

const avatarInitials: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  color: "#FFFFFF",
  margin: "0",
  lineHeight: "36px",
};

const commenterInfo: React.CSSProperties = {
  verticalAlign: "middle",
};

const commenterName: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0",
  lineHeight: "20px",
};

const commentTime: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
  margin: "2px 0 0",
  lineHeight: "18px",
};

const commentPreview: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "24px",
  color: "#4B4B4B",
  margin: "0",
  fontStyle: "italic",
};

const postRefSection: React.CSSProperties = {
  padding: "16px 40px 8px",
};

const postRefLabel: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 700,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
  margin: "0 0 8px",
};

const postRefBox: React.CSSProperties = {
  borderLeft: "3px solid #E85D3A",
  paddingLeft: "16px",
};

const postRefTitle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 700,
  color: "#1A1A1A",
  margin: "0 0 4px",
  lineHeight: "22px",
};

const postRefMeta: React.CSSProperties = {
  fontSize: "13px",
  color: "#6B7280",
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
  padding: "14px 32px",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
};

const ctaSubtext: React.CSSProperties = {
  margin: "12px 0 0",
};

const replyLink: React.CSSProperties = {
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
