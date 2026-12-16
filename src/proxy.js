import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request) {
    const isLoggingIn = true;

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (session) {
        return NextResponse.next();
    }

    const loginUrl = new URL("/login", request.url);
    
    // Store the page the user originally wanted to visit
    loginUrl.searchParams.set(
        "callbackUrl",
        request.nextUrl.pathname + request.nextUrl.search,
    );

    return NextResponse.redirect(loginUrl);
}

export const config = {
    matcher: ["/career", "/about-us", "/news/:path*"],
};
