import { APP_VERSION, AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME } from "@/lib/site";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getT } from "@/lib/i18n/server";

/** Project credits: open source repository and author, plus the language choice. */
export async function SiteCredits({ className = "" }: { className?: string }) {
  const t = await getT();
  const [createdBefore, createdAfter] = t(
    "Created by {author} — Made with ❤️ from Madrid & Herencia (Ciudad Real), Spain"
  ).split("{author}");
  return (
    <div className={`flex flex-col gap-1 text-[11px] text-text-muted ${className}`}>
      <span>
        {SITE_NAME} v{APP_VERSION} &mdash; {t("open source under the AGPL-3.0")} &mdash;{" "}
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-secondary">
          {t("Source code on GitHub")}
        </a>
      </span>
      <span>
        {createdBefore}
        <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-secondary">
          {AUTHOR_NAME}
        </a>
        {createdAfter}
      </span>
      <LanguageSwitcher className="mt-1" />
    </div>
  );
}
