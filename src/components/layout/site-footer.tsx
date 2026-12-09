import { APP_VERSION, AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME } from "@/lib/site";

/** Project credits: open source repository and author. */
export function SiteCredits({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-1 text-[11px] text-text-muted ${className}`}>
      <span>
        {SITE_NAME} v{APP_VERSION} &mdash; open source under the AGPL-3.0 &mdash;{" "}
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-secondary">
          Source code on GitHub
        </a>
      </span>
      <span>
        Created by{" "}
        <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-secondary">
          {AUTHOR_NAME}
        </a>{" "}
        &mdash; Made with &#10084;&#65039; from Madrid &amp; Herencia (Ciudad Real), Spain
      </span>
    </div>
  );
}
