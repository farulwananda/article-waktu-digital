import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { Package, TrendingUp, Clock, AlertCircle, Users, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default async function PanelPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/dashboard');
  }

  // Fetch statistics from database
  const [totalUsers, activeSubscriptions, totalRevenue, pendingPayments] = await Promise.all([
    prisma.users.count(),
    prisma.subscriptions.count({ where: { status: 'ACTIVE' } }),
    prisma.transactions.aggregate({
      where: { status: 'SUCCESS' },
      _sum: { amount: true },
    }),
    prisma.transactions.count({ where: { status: 'PENDING' } }),
  ]);

  const stats = [
    { 
      label: "Total Users", 
      value: totalUsers.toString(), 
      icon: Users, 
      color: "bg-blue-500" 
    },
    { 
      label: "Active Subscriptions", 
      value: activeSubscriptions.toString(), 
      icon: Package, 
      color: "bg-green-500" 
    },
    { 
      label: "Total Revenue", 
      value: `Rp ${((totalRevenue._sum.amount || 0) / 1000).toLocaleString('id-ID')}K`, 
      icon: CreditCard, 
      color: "bg-orange-500" 
    },
    { 
      label: "Pending Payments", 
      value: pendingPayments.toString(), 
      icon: AlertCircle, 
      color: "bg-red-500" 
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your platform performance
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-2 bg-white shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`h-12 w-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a
          href="/panel/users"
          className="p-6 border-2 rounded-lg bg-white hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Manage Users</h3>
              <p className="text-sm text-muted-foreground">View and edit all users</p>
            </div>
          </div>
        </a>

        <a
          href="/panel/packages"
          className="p-6 border-2 rounded-lg bg-white hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-green-600 flex items-center justify-center">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Manage Packages</h3>
              <p className="text-sm text-muted-foreground">Configure pricing plans</p>
            </div>
          </div>
        </a>

        <a
          href="/panel/transactions"
          className="p-6 border-2 rounded-lg bg-white hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-orange-600 flex items-center justify-center">
              <CreditCard className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Transactions</h3>
              <p className="text-sm text-muted-foreground">Monitor all payments</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
