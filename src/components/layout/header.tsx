import Link from "next/link";
import { auth } from "@/lib/auth";
import { UserMenu } from "./user-menu";

export async function Header() {
  const session = await auth();

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-4 pl-14 md:px-6">
      <div />
      <div className="flex items-center gap-3">
        {session?.user ? (
          <UserMenu
            name={session.user.name ?? "User"}
            email={session.user.email ?? ""}
            image={session.user.image ?? undefined}
          />
        ) : (
          <Link
            href="/login"
            className="rounded-[var(--radius-sm)] bg-accent px-4 py-1.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
