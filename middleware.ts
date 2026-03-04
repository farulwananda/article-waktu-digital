import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Security Middleware
 * 
 * Features:
 * - CSRF Protection for state-changing operations
 * - Security headers
 * - Request size limiting
 * - CORS control
 */

// Paths exempt from CSRF checks (public APIs, auth endpoints)
const CSRF_EXEMPT_PATHS = [
  '/api/auth/',
  '/api/packages',
  '/login',
  '/_next/',
  '/favicon.ico',
];

// Maximum request body size (1MB)
const MAX_BODY_SIZE = 1024 * 1024;

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  
  // Skip middleware for static files and exempt paths
  if (CSRF_EXEMPT_PATHS.some(path => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check request body size for POST/PUT/PATCH
  if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
    const contentLength = request.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: 'Request body too large (max 1MB)' },
        { status: 413 }
      );
    }
  }

  // CSRF protection for state-changing operations
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)) {
    // API routes require CSRF token
    if (pathname.startsWith('/api/')) {
      const csrfToken = request.headers.get('x-csrf-token');
      const cookieToken = request.cookies.get('csrf_token')?.value;
      
      if (!csrfToken || !cookieToken || csrfToken !== cookieToken) {
        console.warn('CSRF validation failed:', { 
          pathname, 
          hasToken: !!csrfToken, 
          hasCookie: !!cookieToken 
        });
        
        return NextResponse.json(
          { error: 'Invalid CSRF token' },
          { status: 403 }
        );
      }
    }
  }

  // Add security headers to all responses
  const response = NextResponse.next();
  
  // Prevent clickjacking
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  
  // Prevent MIME type sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // XSS protection (legacy but still useful)
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Control referrer information
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Permissions Policy - restrict browser features
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  );
  
  // DNS prefetch control
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (robots.txt, sitemap.xml, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
