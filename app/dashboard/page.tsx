import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import DashboardClient from './page.client';

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const isAdmin = session.user.role === 'ADMIN';

  // Fetch subscription for clients
  let subscription = null;
  if (!isAdmin) {
    subscription = await prisma.subscriptions.findUnique({
      where: {
        user_id: session.user.id,
      },
      include: {
        packages: true,
      },
    });
  }

  return (
    <DashboardClient
      session={session}
      isAdmin={isAdmin}
      subscription={subscription}
    />
  );
}
