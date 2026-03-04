import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const session = await auth();
  const { searchParams } = new URL(request.url);
  const pathname = searchParams.get('pathname') || '/';

  // Routes that require authentication
  const apiRoutes = ['/api/seo-outline', '/api/article', '/api/paraphrase', '/api/analyze', '/api/humanize'];
  const dashboardRoutes = ['/dashboard'];
  const panelRoutes = ['/panel'];

  // Check if the request is for a protected API route
  const isProtectedApiRoute = apiRoutes.some(route => pathname.startsWith(route));

  // Check if the request is for dashboard (client)
  const isDashboardRoute = dashboardRoutes.some(route => pathname.startsWith(route));

  // Check if the request is for panel (admin)
  const isPanelRoute = panelRoutes.some(route => pathname.startsWith(route));

  // If it's a protected API route and user is not logged in
  if (isProtectedApiRoute && !session) {
    return NextResponse.json(
      { error: 'Unauthorized', message: 'Silakan login untuk melanjutkan' },
      { status: 401 }
    );
  }

  // If it's a dashboard route and user is not logged in
  if (isDashboardRoute && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If it's a panel route and user is not logged in
  if (isPanelRoute && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Role-based access control for panel routes (admin only)
  if (isPanelRoute && session) {
    if (session.user?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // Prevent admin from accessing client dashboard (redirect admin to panel)
  if (isDashboardRoute && session && session.user?.role === 'ADMIN') {
    return NextResponse.redirect(new URL('/panel', request.url));
  }

  // Return success - allow the request to proceed
  return NextResponse.json({ success: true });
}
