import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Session cookie name
const SESSION_COOKIE_NAME = 'admin_session';

// Protected routes
const PROTECTED_PREFIX = '/admin';
const LOGIN_PATH = '/login';

// Get JWT secret (must match auth.ts)
function getSecretKey() {
    const secret = process.env.JWT_SECRET || process.env.SANITY_API_TOKEN || 'fallback-secret-change-in-production';
    return new TextEncoder().encode(secret);
}

// Verify JWT session token
async function hasValidSession(request: NextRequest): Promise<boolean> {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);
    if (!sessionCookie?.value) return false;

    try {
        await jwtVerify(sessionCookie.value, getSecretKey());
        return true;
    } catch {
        // Token invalid or expired
        return false;
    }
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip middleware for login page and public routes
    if (pathname === LOGIN_PATH || !pathname.startsWith(PROTECTED_PREFIX)) {
        return NextResponse.next();
    }

    // Check session (async JWT verification)
    const isValid = await hasValidSession(request);
    if (!isValid) {
        // Redirect to login page
        const loginUrl = new URL(LOGIN_PATH, request.url);
        loginUrl.searchParams.set('from', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Allow request to continue
    return NextResponse.next();
}

// Configure middleware to run on admin routes
export const config = {
    matcher: [
        '/admin/:path*',
    ],
};