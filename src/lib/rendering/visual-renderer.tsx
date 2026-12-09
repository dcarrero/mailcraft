import React from "react";
import { render } from "@react-email/render";
import {
  Html, Head, Body, Container, Text, Img, Button,
  Hr, Section, Column, Row, Heading, Link, Preview,
} from "@react-email/components";
import type { EmailDocument, EmailBlock, BlockStyles, RenderResult } from "./types";
import { RenderError } from "./errors";

const MAX_NESTING_DEPTH = 3;

export function blocksToReactEmail(doc: EmailDocument): React.ReactElement {
  return (
    <Html>
      <Head />
      {doc.settings.previewText && <Preview>{doc.settings.previewText}</Preview>}
      <Body style={{
        backgroundColor: doc.settings.backgroundColor || "#ffffff",
        fontFamily: doc.settings.fontFamily || "Arial, sans-serif",
      }}>
        <Container style={{ maxWidth: doc.settings.width || 600, margin: "0 auto" }}>
          {doc.blocks.map((block) => renderBlock(block, 0))}
        </Container>
      </Body>
    </Html>
  );
}

function renderBlock(block: EmailBlock, depth: number): React.ReactElement {
  if (depth > MAX_NESTING_DEPTH) {
    return <Text key={block.id} style={{ color: "#999" }}>[Max nesting depth reached]</Text>;
  }

  const baseStyle = blockStyles(block.styles);

  switch (block.type) {
    case "text":
      return (
        <Text key={block.id} style={{
          ...baseStyle,
          fontSize: block.fontSize,
          color: block.color,
          lineHeight: block.lineHeight ? `${block.lineHeight}` : undefined,
        }}>
          {block.content}
        </Text>
      );

    case "heading":
      return (
        <Heading key={block.id} as={block.level ?? "h2"} style={{
          ...baseStyle,
          color: block.color,
        }}>
          {block.content}
        </Heading>
      );

    case "image": {
      const img = <Img key={block.id} src={block.src} alt={block.alt}
        width={block.width} height={block.height} style={baseStyle} />;
      if (block.href) {
        return <Link href={block.href}>{img}</Link>;
      }
      return img;
    }

    case "button":
      return (
        <Button key={block.id} href={block.href} style={{
          ...baseStyle,
          backgroundColor: block.backgroundColor || "#000000",
          color: block.color || "#ffffff",
          borderRadius: block.borderRadius ? `${block.borderRadius}px` : undefined,
          fontSize: block.fontSize,
          padding: "12px 24px",
          display: "inline-block",
          textDecoration: "none",
        }}>
          {block.text}
        </Button>
      );

    case "divider":
      return <Hr key={block.id} style={baseStyle} />;

    case "spacer":
      return <Section key={block.id} style={{ height: block.height ?? 20 }} />;

    case "columns":
      return (
        <Row key={block.id} style={baseStyle}>
          {block.columns.map((col, i) => (
            <Column key={`${block.id}-col-${i}`} style={{ width: col.width, verticalAlign: "top" }}>
              {col.blocks.map((b) => renderBlock(b, depth + 1))}
            </Column>
          ))}
        </Row>
      );

    case "social":
      return (
        <Section key={block.id} style={{ ...baseStyle, textAlign: "center" }}>
          {block.networks.map((n, i) => (
            <Link key={i} href={n.href} style={{ margin: "0 8px", textDecoration: "none" }}>
              {n.name}
            </Link>
          ))}
        </Section>
      );

    case "footer":
      return (
        <Section key={block.id} style={{
          ...baseStyle,
          fontSize: 12,
          color: "#666666",
          textAlign: "center",
          padding: "20px 0",
        }}>
          <Text>{block.content}</Text>
        </Section>
      );

    case "code":
      // Code blocks within visual editor are rendered as-is (escaped)
      return <Text key={block.id} style={{ ...baseStyle, fontFamily: "monospace" }}>{block.jsx}</Text>;

    default:
      return <React.Fragment key={(block as { id: string }).id} />;
  }
}

function blockStyles(styles?: BlockStyles): React.CSSProperties {
  if (!styles) return {};
  return {
    padding: styles.padding,
    margin: styles.margin,
    backgroundColor: styles.backgroundColor,
    borderRadius: styles.borderRadius,
    textAlign: styles.textAlign,
  };
}

export async function compileVisual(doc: EmailDocument): Promise<RenderResult> {
  if (!doc || !doc.blocks) {
    throw new RenderError("Invalid email document: missing blocks");
  }
  if (doc.blocks.length > 200) {
    throw new RenderError("Template exceeds 200 block limit");
  }

  const element = blocksToReactEmail(doc);
  const html = await render(element);
  const text = await render(element, { plainText: true });
  return { html, text };
}
