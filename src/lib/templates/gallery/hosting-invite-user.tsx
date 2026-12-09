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

const HostingInviteUser = () => {
  return (
    <Html>
      <Head />
      <Preview>Join Acme on HostCo</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Logo */}
          <Section style={logoSection}>
            <Img
              src="/gallery/hostco-logo.png"
              width="40"
              height="37"
              alt="HostCo"
              style={logo}
            />
          </Section>

          {/* Heading */}
          <Heading style={heading}>
            Join <strong>Acme</strong> on <strong>HostCo</strong>
          </Heading>

          {/* Greeting */}
          <Text style={paragraph}>Hello samrivera,</Text>

          {/* Invite text */}
          <Text style={paragraph}>
            <strong>Jordan</strong> (
            <Link href="mailto:jordan.lee@example.com" style={inlineLink}>
              jordan.lee@example.com
            </Link>
            ) has invited you to the <strong>Acme</strong> team on{" "}
            <strong>HostCo</strong>.
          </Text>

          {/* Avatars row */}
          <Section style={avatarSection}>
            <Row>
              <Column style={avatarColumn}>
                <Img
                  src="/gallery/hostco-user.png"
                  width="64"
                  height="64"
                  alt="Jordan Lee"
                  style={avatar}
                />
              </Column>
              <Column style={arrowColumn}>
                <Text style={arrowText}>→</Text>
              </Column>
              <Column style={avatarColumn}>
                <Img
                  src="/gallery/hostco-team.png"
                  width="64"
                  height="64"
                  alt="Acme"
                  style={avatar}
                />
              </Column>
            </Row>
          </Section>

          {/* CTA Button */}
          <Section style={ctaSection}>
            <Button
              style={ctaButton}
              href="https://hostco.example/teams/invite/acme"
            >
              Join the team
            </Button>
          </Section>

          {/* Invite link text */}
          <Text style={inviteLinkText}>
            or copy and paste this URL into your browser:{" "}
            <Link
              href="https://hostco.example/teams/invite/acme"
              style={inlineLink}
            >
              https://hostco.example/teams/invite/acme
            </Link>
          </Text>

          <Hr style={divider} />

          {/* Footer */}
          <Text style={footerText}>
            This invitation was intended for{" "}
            <Text style={footerBold}>samrivera</Text>. This invite was sent
            from <Text style={footerBold}>192.168.1.1</Text> located in{" "}
            <Text style={footerBold}>San Francisco, CA</Text>. If you were not
            expecting this invitation, you can ignore this email. If you are
            concerned about your account&apos;s safety, please reply to this email to
            get in touch with us.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default HostingInviteUser;

export const metadata = {
  name: "Hosting Invite User",
  slug: "hosting-invite-user",
  description:
    "Team invitation email from a fictional cloud hosting platform, with user and team avatars, join button, and security footer.",
  category: "notification" as const,
  tags: ["notification", "invite", "team", "hosting"],
};

/* ---------- Styles ---------- */

const body: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "465px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "4px",
  border: "1px solid #eaeaea",
  padding: "20px",
};

const logoSection: React.CSSProperties = {
  padding: "20px 0",
  textAlign: "center" as const,
};

const logo: React.CSSProperties = {
  borderRadius: "0",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 400,
  color: "#000000",
  lineHeight: "32px",
  margin: "0 0 16px",
  textAlign: "center" as const,
  padding: "0",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#000000",
  margin: "0 0 16px",
};

const inlineLink: React.CSSProperties = {
  color: "#067df7",
  textDecoration: "none",
};

const avatarSection: React.CSSProperties = {
  padding: "16px 0",
};

const avatarColumn: React.CSSProperties = {
  width: "64px",
  textAlign: "center" as const,
};

const arrowColumn: React.CSSProperties = {
  textAlign: "center" as const,
  verticalAlign: "middle",
};

const arrowText: React.CSSProperties = {
  fontSize: "24px",
  color: "#000000",
  margin: "0",
};

const avatar: React.CSSProperties = {
  borderRadius: "50%",
};

const ctaSection: React.CSSProperties = {
  padding: "16px 0",
  textAlign: "center" as const,
};

const ctaButton: React.CSSProperties = {
  backgroundColor: "#4338ca",
  color: "#ffffff",
  fontSize: "12px",
  fontWeight: 600,
  padding: "12px 24px",
  borderRadius: "5px",
  textDecoration: "none",
  display: "inline-block",
};

const inviteLinkText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#666666",
  margin: "0 0 16px",
};

const divider: React.CSSProperties = {
  borderColor: "#eaeaea",
  margin: "20px 0",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#666666",
  margin: "0",
};

const footerBold: React.CSSProperties = {
  fontWeight: 700,
  color: "#000000",
  display: "inline",
  fontSize: "12px",
  lineHeight: "20px",
};
