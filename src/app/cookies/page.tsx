import { LegalPage } from "@/components/legal/legal-page";
import { getLegalInfo, localizeLegalInfo } from "@/lib/legal";
import { getLocale, getT } from "@/lib/i18n/server";
import { CookiePolicyEn } from "./cookies-en";
import { CookiePolicyEs } from "./cookies-es";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Cookie Policy") };
}

export default async function CookiePolicyPage() {
  const [t, locale] = await Promise.all([getT(), getLocale()]);
  const legal = localizeLegalInfo(getLegalInfo(), t);
  const Body = locale === "es" ? CookiePolicyEs : CookiePolicyEn;
  return (
    <LegalPage title={t("Cookie Policy")} path="/cookies" legal={legal}>
      <Body legal={legal} />
    </LegalPage>
  );
}
