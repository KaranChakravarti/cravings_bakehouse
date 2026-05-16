
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const url = new URL(req.url);

  // 1. Skip protection for the login page to avoid infinite redirect
  if (url.pathname === "/admin/login") {
    return NextResponse.next();
  }

  // 2. Protect Admin routes with the custom session cookie
  if (isProtectedRoute(req)) {
    const adminSession = req.cookies.get("admin_session");

    if (adminSession?.value !== "authenticated") {
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|pptx?)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
