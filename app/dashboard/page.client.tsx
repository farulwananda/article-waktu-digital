"use client";

import { Session } from "next-auth";
import { Package, TrendingUp, Clock, AlertCircle, FileText, Zap, History, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Subscription {
  id: string;
  user_id: string;
  package_id: string;
  status: string | null;
  start_date: Date | null;
  end_date: Date | null;
  usage_count: number;
  packages: {
    id: string;
    name: string;
    type: string;
    price: number;
    max_usage: number;
    duration: number;
  } | null;
}

interface DashboardClientProps {
  session: Session;
  isAdmin: boolean;
  subscription: Subscription | null;
}

export default function DashboardClient({ session, isAdmin, subscription }: DashboardClientProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">
            Welcome back, {session.user?.name || "User"}!
          </h2>
          <p className="text-muted-foreground mt-1">
            {isAdmin
              ? "Manage your platform from here"
              : "Create amazing content with AI"}
          </p>
        </div>
        <Badge variant={isAdmin ? "default" : "secondary"}>
          {isAdmin ? "Admin" : "Client"}
        </Badge>
      </div>

      {/* Stats Cards */}
      {isAdmin ? (
        <AdminStatsCards />
      ) : (
        <ClientStatsCards subscription={subscription} />
      )}

      {/* Quick Actions */}
      <Card className="border-2 bg-white shadow-lg">
        <CardHeader className="border-b-2 pb-4">
          <h3 className="text-xl font-bold">Quick Actions</h3>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {isAdmin ? (
              <>
                <QuickActionCard
                  title="Manage Users"
                  description="View and manage all users"
                  href="/dashboard/users"
                  icon={TrendingUp}
                />
                <QuickActionCard
                  title="Manage Packages"
                  description="Configure pricing packages"
                  href="/dashboard/packages"
                  icon={Package}
                />
                <QuickActionCard
                  title="Transactions"
                  description="View all transactions"
                  href="/dashboard/transactions"
                  icon={Clock}
                />
              </>
            ) : (
              <>
                <QuickActionCard
                  title="Generate Article"
                  description="Create SEO article with AI"
                  href="/dashboard/generate"
                  icon={FileText}
                />
                <QuickActionCard
                  title="Article History"
                  description="View past articles"
                  href="/dashboard/articles"
                  icon={History}
                />
                <QuickActionCard
                  title="My Transactions"
                  description="View payment history"
                  href="/dashboard/my-transactions"
                  icon={CreditCard}
                />
                <QuickActionCard
                  title="Upgrade Plan"
                  description="Choose the best plan"
                  href="/dashboard/billing"
                  icon={Zap}
                />
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminStatsCards() {
  const stats = [
    { label: "Total Users", value: "0", icon: TrendingUp, color: "bg-blue-500" },
    { label: "Active Subscriptions", value: "0", icon: Package, color: "bg-green-500" },
    { label: "Total Revenue", value: "Rp 0", icon: Clock, color: "bg-orange-500" },
    { label: "Pending Payments", value: "0", icon: AlertCircle, color: "bg-red-500" },
  ];

  return (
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
  );
}

function ClientStatsCards({ subscription }: { subscription: Subscription | null }) {
  const packageName = subscription?.packages?.name || "Free";
  const packageType = subscription?.packages?.type || "FREE";
  const maxUsage = subscription?.packages?.max_usage || 3;
  const usageCount = subscription?.usage_count || 0;
  const remaining = Math.max(0, maxUsage - usageCount);

  // Calculate days remaining
  const endDate = subscription?.end_date;
  const daysRemaining = endDate
    ? Math.ceil((new Date(endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : Infinity;

  const isActive = subscription?.status === 'ACTIVE';

  const stats = [
    { 
      label: "Current Plan", 
      value: packageName, 
      icon: Package, 
      color: isActive ? "bg-orange-500" : "bg-gray-500",
      subtext: packageType
    },
    { 
      label: "Articles Created", 
      value: `${usageCount}/${maxUsage}`, 
      icon: FileText, 
      color: "bg-blue-500" 
    },
    { 
      label: "Articles Remaining", 
      value: remaining.toString(), 
      icon: TrendingUp, 
      color: remaining > 0 ? "bg-green-500" : "bg-red-500" 
    },
    { 
      label: "Days Remaining", 
      value: daysRemaining === Infinity ? "∞" : Math.max(0, daysRemaining).toString(), 
      icon: Clock, 
      color: daysRemaining === Infinity || daysRemaining > 7 ? "bg-purple-500" : "bg-red-500" 
    },
  ];

  return (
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
                  {stat.subtext && (
                    <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                  )}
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
  );
}

interface QuickActionCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
}

function QuickActionCard({ title, description, href, icon: Icon }: QuickActionCardProps) {
  return (
    <Link href={href}>
      <Card className="border-2 bg-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold">{title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
