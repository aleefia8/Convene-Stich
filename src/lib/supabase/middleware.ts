import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) =>
                        request.cookies.set(name, value)
                    );
                    supabaseResponse = NextResponse.next({
                        request,
                    });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    // 1. Refresh the session if expired
    const {
        data: { user },
        error
    } = await supabase.auth.getUser();

    const path = request.nextUrl.pathname;

    // 2. Define protected routes
    const protectedRoutes = ['/feed', '/explore', '/communities', '/tickets', '/profile', '/networking', '/organizer', '/sponsor', '/settings'];
    const isProtectedRoute = protectedRoutes.some(route =>
        path === route || path.startsWith(route + '/')
    );

    // 3. Debug logging for development (helps catch loops)
    if (process.env.NODE_ENV === 'development') {
        const timestamp = new Date().toISOString();
        console.log(`[Middleware] ${timestamp} | Path: ${path} | User: ${!!user}`);
    }

    // 4. Redirect Logic (Harden against loops)

    // Redirect to auth if accessing protected route without session
    if (isProtectedRoute && !user) {
        if (path === '/auth') return supabaseResponse; // Already headed to auth

        const url = request.nextUrl.clone();
        url.pathname = '/auth';
        // Preserve the original destination for redirect after login
        url.searchParams.set('next', path);
        return NextResponse.redirect(url);
    }

    // Redirect to feed if accessing auth page with active session
    if (path.startsWith('/auth') && user) {
        const url = request.nextUrl.clone();
        url.pathname = '/feed';
        return NextResponse.redirect(url);
    }

    return supabaseResponse;
}
