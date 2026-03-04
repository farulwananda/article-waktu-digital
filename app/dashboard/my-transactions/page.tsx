import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { DataTable } from '@/components/admin/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatNumber } from '@/lib/utils';

type Transaction = {
  id: string;
  midtrans_order_id: string | null;
  amount: number;
  status: string;
  payment_type: string | null;
  paid_at: Date | null;
  created_at: Date;
  subscriptions: {
    packages: {
      name: string;
    };
  } | null;
};

interface MyTransactionsPageProps {
  transactions: Transaction[];
}

export default async function MyTransactionsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const transactions = await prisma.transactions.findMany({
    where: {
      user_id: session.user.id,
    },
    include: {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return <Badge variant="success">Success</Badge>;
      case 'PENDING':
        return <Badge variant="secondary">Pending</Badge>;
      case 'FAILED':
        return <Badge variant="destructive">Failed</Badge>;
      case 'EXPIRED':
        return <Badge variant="outline">Expired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const columns: ColumnDef<Transaction>[] = [
    {
      accessorKey: 'subscriptions',
      header: 'Package',
      cell: ({ row }) => {
        const subscription = row.getValue('subscriptions') as Transaction['subscriptions'];
        return subscription?.packages?.name || 'Direct Purchase';
      },
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: ({ row }) => `Rp ${formatNumber(row.getValue('amount'))}`,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => getStatusBadge(row.getValue('status')),
    },
    {
      accessorKey: 'payment_type',
      header: 'Payment Method',
      cell: ({ row }) => row.getValue('payment_type') || '-',
    },
    {
      accessorKey: 'paid_at',
      header: 'Paid At',
      cell: ({ row }) => {
        const paidAt = row.getValue('paid_at') as Date | null;
        return paidAt ? formatDate(paidAt) : '-';
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Created',
      cell: ({ row }) => formatDate(row.getValue('created_at')),
    },
  ];

  // Calculate statistics
  const totalSpent = transactions
    .filter((t) => t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingCount = transactions.filter((t) => t.status === 'PENDING').length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">My Transactions</h1>
        <p className="text-muted-foreground">
          View your payment and transaction history
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 mb-8">
        <div className="rounded-lg border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Total Spent</div>
          <div className="mt-2 text-2xl font-bold">Rp {formatNumber(totalSpent)}</div>
        </div>
        <div className="rounded-lg border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Pending Payments</div>
          <div className="mt-2 text-2xl font-bold text-orange-600">{pendingCount}</div>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Transaction History</h2>
              <p className="text-sm text-muted-foreground">
                Total {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
        <div className="p-6">
          {transactions.length > 0 ? (
            <DataTable columns={columns} data={transactions} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No transactions yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
