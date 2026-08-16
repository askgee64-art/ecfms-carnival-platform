import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy',
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({
            name,
            value,
            ...options,
          });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({
            name,
            value: '',
            ...options,
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // Strict route protection for admin and secure routes
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
  const isScannerRoute = request.nextUrl.pathname.startsWith('/scanner');
  const isVendorRoute = request.nextUrl.pathname.startsWith('/vendor');

  if (isAdminRoute || isScannerRoute || isVendorRoute) {
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    // Fetch profile to verify enterprise role
    const { data: profile } = await supabase.from('profiles').select('role, permissions').eq('id', user.id).single();
    
    if (!profile) {
      return NextResponse.redirect(new URL('/login?error=UnauthorizedAccess', request.url));
    }

    if (isAdminRoute && !['SUPER_ADMIN', 'SUB_ADMIN', 'STAFF'].includes(profile.role)) {
       return NextResponse.redirect(new URL('/login?error=UnauthorizedAdmin', request.url));
    }

    if (isScannerRoute && !['SUPER_ADMIN', 'STAFF'].includes(profile.role)) {
      return NextResponse.redirect(new URL('/login?error=UnauthorizedScanner', request.url));
    }

    if (isVendorRoute && !['SUPER_ADMIN', 'VENDOR'].includes(profile.role)) {
      return NextResponse.redirect(new URL('/login?error=UnauthorizedVendor', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|images|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
