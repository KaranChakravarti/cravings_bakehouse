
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
    // We check sessionClaims which contains the user's email and metadata
    // Note: Ensure your Clerk Dashboard -> Sessions -> Edit Session Token 
    // includes 'email' and 'public_metadata' for this to work perfectly.
    const userEmail = session.sessionClaims?.email as string | undefined;
    const userRole = (session.sessionClaims?.metadata as any)?.role;

    const isAdmin = userEmail === "kk296231555@gmail.com" || userRole === "admin";

    if (!isAdmin) {
      // Redirect unauthorized users to the home page
      const url = new URL("/", req.url);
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
