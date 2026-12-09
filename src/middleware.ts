import NextAuth from "next-auth";

// Minimal config for edge middleware — no adapter, no email provider
const { auth } = NextAuth({
  providers: [],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const { pathname } = request.nextUrl;

      const isProtected =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/templates") ||
        pathname.startsWith("/settings") ||
        pathname.startsWith("/brand-kit") ||
        pathname.startsWith("/exports") ||
        pathname.startsWith("/api-keys");

      if (isProtected && !isLoggedIn) {
        return false; // redirects to signIn page
      }

      // Redirect logged-in users away from login page
      if (pathname === "/login" && isLoggedIn) {
        return Response.redirect(new URL("/dashboard", request.nextUrl.origin));
      }

      return true;
    },
  },
});

export default auth;

export const config = {
  matcher: [
    "/((?!api/|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|txt|xml)$).*)",
  ],
};
