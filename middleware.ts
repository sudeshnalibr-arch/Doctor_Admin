import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // 1. Check for the authentication token in cookies
  // Middleware cannot access Redux state; it must use cookies.
  const token = request.cookies.get("token")?.value;

  // 2. Define your protected Admin routes
  const adminRoutes = [
    "/dashboard",
    "/departments",
    "/doctor",
    "/appointments",
    "/locations"
  ];

  const isProtectedRoute = adminRoutes.some((route) => pathname.startsWith(route));
  const isAuthRoute = pathname.startsWith("/login");

  // 3. Logic: Protect Admin Routes
  if (isProtectedRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    
    // Pass a query parameter so the Login page knows to show the "Access Denied" message
    loginUrl.searchParams.set("message", "denied");
    loginUrl.searchParams.set("callbackUrl", pathname);
    
    return NextResponse.redirect(loginUrl);
  }

  // 4. Logic: Redirect authenticated admins away from the Login page
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// 5. Matcher configuration to optimize performance
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/departments/:path*",
    "/doctor/:path*",
    "/appointments/:path*",
    "/locations/:path*",
    "/login"
  ],
};