import { LegalPage } from "@/components/legal/legal-page";
import { getLegalInfo, localizeLegalInfo } from "@/lib/legal";
import { getLocale, getT } from "@/lib/i18n/server";
import { TermsEn } from "./terms-en";
import { TermsEs } from "./terms-es";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Terms of Service") };
}

export default async function TermsPage() {
  const [t, locale] = await Promise.all([getT(), getLocale()]);
  const legal = localizeLegalInfo(getLegalInfo(), t);
  const Body = locale === "es" ? TermsEs : TermsEn;
  return (
    <LegalPage title={t("Terms of Service")} path="/terms" legal={legal}>
      <Body legal={legal} />
    </LegalPage>
  );
}
