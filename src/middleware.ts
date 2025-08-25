import { NextRequest,NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
    const token = await getToken({ req });
    
    if (!token) {
        // If API route → return JSON error
        if (req.nextUrl.pathname.startsWith('/api/')) {
            return NextResponse.json('Unauthorized', { status: 403 });
        }
        // If page route → redirect to login
        return NextResponse.redirect(new URL('/login', req.url));
    }
    
    return NextResponse.next();
}