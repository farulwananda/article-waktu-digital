"use client";

import { DataTable } from '@/components/admin/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { formatNumber, formatDate } from '@/lib/utils';

type Transaction = {
  id: string;
  midtrans_order_id: string | null;
  amount: number;
  status: string;
  payment_type: string | null;
  paid_at: Date | null;
  created_at: Date;
  users: {
    name: string | null;
    email: string;
  };
  subscriptions: {
    packages: {
      name: string;
    };
  } | null;
};

interface TransactionsPageProps {
  transactions: Transaction[];
}

export default function TransactionsPageClient({ transactions }: TransactionsPageProps) {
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
      accessorKey: 'users',
      header: 'User',
      cell: ({ row }) => {
        const user = row.getValue('users') as Transaction['users'];
        return (
          <div>
            <div className="font-medium">{user?.name || 'Anonymous'}</div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
          </div>
        );
      },
    },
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
      header: 'Payment Type',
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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Transactions Management</h1>
        <p className="text-muted-foreground">
          Monitor and manage all transactions
        </p>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">All Transactions</h2>
              <p className="text-sm text-muted-foreground">
                Total {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <DataTable columns={columns} data={transactions} />
        </div>
      </div>
    </div>
  );
}
