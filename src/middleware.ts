import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const ua = request.headers.get("user-agent") || "";
  const xRequestedWith = request.headers.get("x-requested-with") || "";

  // Android WebView ka default '; wv)' marker, custom 'ClassFocusApp' UA, ya X-Requested-With header check
  const isAndroidWebView =
    /;\s*wv\)|ClassFocusApp/i.test(ua) ||
    (xRequestedWith.length > 0 && xRequestedWith !== "XMLHttpRequest");

  const hasInAppParam = searchParams.get("inapp") === "1";
  const hasInAppCookie = request.cookies.get("cf_webview")?.value === "1";

  const isWebView = isAndroidWebView || hasInAppParam || hasInAppCookie;

  // WebView me /download kholne ki koshish par turant Home (/) par bhej do
  if (isWebView && pathname.startsWith("/download")) {
    const redirectUrl = new URL("/", request.url);
    const res = NextResponse.redirect(redirectUrl);
    res.cookies.set("cf_webview", "1", { path: "/", sameSite: "lax" });
    return res;
  }

  const response = NextResponse.next();

  // Cookie set karo taaki baaki components bhi WebView ko pehchan sakein
  if (isWebView && !hasInAppCookie) {
    response.cookies.set("cf_webview", "1", { path: "/", sameSite: "lax" });
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/download/:path*",
    "/features/:path*",
    "/guide/:path*",
    "/privacy/:path*",
  ],
};
