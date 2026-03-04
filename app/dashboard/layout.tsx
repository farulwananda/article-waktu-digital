import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ClientSidebar } from '@/components/client/ClientSidebar';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, LogOut, Home } from 'lucide-react';
import Link from 'next/link';
import { signOut } from '@/lib/auth';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const isAdmin = session.user.role === 'ADMIN';
  const Sidebar = isAdmin ? AdminSidebar : ClientSidebar;

  // Fetch user subscription for clients
  let subscription = null;
  if (!isAdmin) {
    subscription = await prisma.subscriptions.findUnique({
      where: { user_id: session.user.id },
      include: {
        packages: true,
      },
    });
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white p-6 flex flex-col">
        <div className="mb-6">
          <h1 className="text-xl font-bold">{isAdmin ? 'Admin Panel' : 'Dashboard'}</h1>
          <p className="text-sm text-muted-foreground">
            {session.user.email}
          </p>
          {!isAdmin && subscription && (
            <div className="mt-2">
              <span className="inline-flex items-center rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700 ring-1 ring-inset ring-orange-600/20">
                {subscription.packages.name}
              </span>
            </div>
          )}
        </div>
        <Sidebar />
        
        {/* Bottom Actions */}
        <div className="mt-auto pt-6 border-t space-y-2">
          <Link href="/">
            <Button variant="outline" className="w-full justify-start gap-2">
              <Home className="h-4 w-4" />
              Home
            </Button>
          </Link>
          <form
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/login' });
            }}
          >
            <Button variant="outline" className="w-full justify-start gap-2 text-red-600 hover:text-red-700">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
