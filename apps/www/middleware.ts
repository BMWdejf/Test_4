import { auth } from "@/lib/auth";

export default auth.middleware({ loginUrl: "/login" });

// Run middleware only on /app routes — auth pages and marketing site are public
export const config = {
  matcher: ["/app/:path*"],
};
