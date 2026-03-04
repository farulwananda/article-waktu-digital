import { prisma } from '@/lib/prisma';
import PackagesPageClient from './page.client';

export default async function PackagesPage() {
  const packages = await prisma.packages.findMany({
    include: {
      _count: {
        select: { subscriptions: true },
      },
    },
    orderBy: {
      price: 'asc',
    },
  }) as any;

  return <PackagesPageClient packages={packages} />;
}
