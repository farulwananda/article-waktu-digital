'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Package, CreditCard, LayoutDashboard, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  {
    title: 'Dashboard',
    href: '/panel',
    icon: LayoutDashboard,
  },
  {
    title: 'AI Providers',
    href: '/panel/ai-providers',
    icon: Zap,
  },
  {
    title: 'Users',
    href: '/panel/users',
    icon: Users,
  },
  {
    title: 'Packages',
    href: '/panel/packages',
    icon: Package,
  },
  {
    title: 'Transactions',
    href: '/panel/transactions',
    icon: CreditCard,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {adminNavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
