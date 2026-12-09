import { getBrandKits } from "@/lib/brand-kit/actions";
import { BrandKitList } from "@/components/brand-kit/brand-kit-list";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Brand kit") };
}

export default async function BrandKitPage() {
  const [kits, t] = await Promise.all([getBrandKits(), getT()]);

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-[1.75rem] text-text-primary">
            {t("Brand Kit")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("Define your brand colors, logo, and fonts. Apply to any template.")}
          </p>
        </div>

        {/* Client component for interactive list */}
        <BrandKitList initialKits={kits} />
      </div>
    </div>
  );
}
