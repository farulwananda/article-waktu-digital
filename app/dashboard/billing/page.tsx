import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import BillingClient from './page.client';

export default async function BillingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  // Fetch packages from database
  const packages = await prisma.packages.findMany({
    where: {
      is_active: true,
    },
    orderBy: {
      price: 'asc',
    },
    include: {
      _count: {
        select: { subscriptions: true },
      },
    },
  }) as any;

  return <BillingClient packages={packages} />;
}
