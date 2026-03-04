import { prisma } from '@/lib/prisma';
import TransactionsPageClient from './page.client';

export default async function TransactionsPage() {
  const transactions = await prisma.transactions.findMany({
    include: {
      users: {
        select: { name: true, email: true },
      },
      subscriptions: {
        include: {
          packages: true,
        },
      },
    },
    orderBy: {
      created_at: 'desc',
    },
  });

  return <TransactionsPageClient transactions={transactions} />;
}
