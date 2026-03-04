import { prisma } from '@/lib/prisma';
import UsersPageClient from './page.client';

export default async function UsersPage() {
  const users = await prisma.users.findMany({
    include: {
      subscription: {
        include: {
          packages: true,
        },
      },
    },
    orderBy: {
      created_at: 'desc',
    },
  });

  return <UsersPageClient users={users} />;
}
