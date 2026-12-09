import { LegalPage } from "@/components/legal/legal-page";
import { getLegalInfo, localizeLegalInfo } from "@/lib/legal";
import { getLocale, getT } from "@/lib/i18n/server";
import { PrivacyPolicyEn } from "./privacy-en";
import { PrivacyPolicyEs } from "./privacy-es";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Privacy Policy") };
}

export default async function PrivacyPolicyPage() {
  const [t, locale] = await Promise.all([getT(), getLocale()]);
  const legal = localizeLegalInfo(getLegalInfo(), t);
  const Body = locale === "es" ? PrivacyPolicyEs : PrivacyPolicyEn;
  return (
    <LegalPage title={t("Privacy Policy")} path="/privacy" legal={legal}>
      <Body legal={legal} />
    </LegalPage>
  );
}
