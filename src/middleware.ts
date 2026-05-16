import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    const session = await auth();
    
    // 1. Force sign-in if not authenticated
    if (!session.userId) {
      return session.redirectToSignIn();
    }

    // 2. Check for Admin privileges
    // sessionClaims contains the user's email and metadata if configured in Clerk Dashboard
    const userEmail = (session.sessionClaims?.email as string | undefined)?.toLowerCase();
    const userRole = (session.sessionClaims?.metadata as any)?.role;

    const ADMIN_EMAIL = "kk296231555@gmail.com".toLowerCase();
    const isAdmin = userEmail === ADMIN_EMAIL || userRole === "admin";

    if (!isAdmin) {
      // Redirect unauthorized users to the home page with a query param
      const url = new URL("/", req.url);
      url.searchParams.set("auth_error", "unauthorized");
      return NextResponse.redirect(url);
    }
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|pptx?)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
