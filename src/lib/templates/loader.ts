import { GalleryTemplateMetadata } from "./types";
import { parseJsxToDocument } from "@/components/editor/visual/jsx-to-visual";
import { readFile } from "fs/promises";
import { join } from "path";
import type { EmailDocument } from "@/components/editor/visual/types";

interface RegistryEntry {
  metadata: GalleryTemplateMetadata;
  load: () => Promise<{ default: React.ComponentType }>;
}

const registry: RegistryEntry[] = [];
let registryLoaded = false;

async function ensureRegistry() {
  if (registryLoaded) return;
  const modules = await Promise.all([
    import("./gallery/welcome-modern"),
    import("./gallery/welcome-minimal"),
    import("./gallery/onboarding-steps"),
    import("./gallery/newsletter-weekly"),
    import("./gallery/newsletter-product"),
    import("./gallery/newsletter-curated"),
    import("./gallery/transactional-receipt"),
    import("./gallery/transactional-password-reset"),
    import("./gallery/transactional-email-confirm"),
    import("./gallery/transactional-invoice"),
    import("./gallery/marketing-product-launch"),
    import("./gallery/marketing-sale"),
    import("./gallery/marketing-event"),
    import("./gallery/notification-alert"),
    import("./gallery/notification-comment"),
    import("./gallery/minimal-text-only"),
    import("./gallery/minimal-single-cta"),
    // Adapted from React Email demo templates (fictional companies)
    import("./gallery/payments-welcome"),
    import("./gallery/productivity-welcome"),
    import("./gallery/issue-tracker-login-code"),
    import("./gallery/notes-magic-link"),
    import("./gallery/cloud-storage-reset-password"),
    import("./gallery/hosting-invite-user"),
    import("./gallery/code-host-access-token"),
    import("./gallery/hardware-receipt"),
    import("./gallery/dev-community-tips"),
    import("./gallery/local-reviews-recent-login"),
  ]);
  for (const mod of modules) {
    if (mod.metadata) {
      registry.push({
        metadata: mod.metadata as GalleryTemplateMetadata,
        load: async () => mod,
      });
    }
  }
  registryLoaded = true;
}

export async function getAllGalleryTemplates(): Promise<GalleryTemplateMetadata[]> {
  await ensureRegistry();
  return registry
    .map((r) => r.metadata)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getGalleryTemplateBySlug(
  slug: string
): Promise<{
  metadata: GalleryTemplateMetadata;
  component: React.ComponentType;
  visualJson: EmailDocument | null;
  sourceCode: string | null;
} | null> {
  await ensureRegistry();
  const entry = registry.find((r) => r.metadata.slug === slug);
  if (!entry) return null;
  const mod = await entry.load();

  // Read source code and parse to visualJson
  let sourceCode: string | null = null;
  let visualJson: EmailDocument | null = null;
  try {
    // Built from the registry entry, never from the requested slug
    const filePath = join(process.cwd(), "src/lib/templates/gallery", `${entry.metadata.slug}.tsx`);
    sourceCode = await readFile(filePath, "utf-8");
    visualJson = parseJsxToDocument(sourceCode);
  } catch {
    // Non-fatal
  }

  return {
    metadata: entry.metadata,
    component: mod.default,
    visualJson,
    sourceCode,
  };
}

export async function getGalleryTemplatesByCategory(
  category: string
): Promise<GalleryTemplateMetadata[]> {
  const all = await getAllGalleryTemplates();
  if (category === "all") return all;
  return all.filter((t) => t.category === category);
}
