// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    // Handle protected API routes
    if (pathname.startsWith('/api/protected')) {
        return await withApiAuth(req);
    }
    // Handle other protected routes
    return await withAuth(req);
}

const withApiAuth = async (req: NextRequest) => {
    const token = await getToken({ req });
    if (!token) {
        return NextResponse.json('Unauthorized', { status: 403 });
    }
    return NextResponse.next();
};

const withAuth = async (req: NextRequest) => {
    const token = await getToken({ req });
    if (!token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }
    return NextResponse.next();
};
export const config = {
    matcher: ['/api/protected/:path*', '/dashboard/:path*']
};
//24August2025-websocket-middleware-JwtToken