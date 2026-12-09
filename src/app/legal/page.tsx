import { LegalPage } from "@/components/legal/legal-page";
import { getLegalInfo, localizeLegalInfo } from "@/lib/legal";
import { getLocale, getT } from "@/lib/i18n/server";
import { LegalNoticeEn } from "./legal-en";
import { LegalNoticeEs } from "./legal-es";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Legal Notice") };
}

export default async function LegalNoticePage() {
  const [t, locale] = await Promise.all([getT(), getLocale()]);
  const legal = localizeLegalInfo(getLegalInfo(), t);
  const Body = locale === "es" ? LegalNoticeEs : LegalNoticeEn;
  return (
    <LegalPage title={t("Legal Notice")} path="/legal" legal={legal}>
      <Body legal={legal} />
    </LegalPage>
  );
}
