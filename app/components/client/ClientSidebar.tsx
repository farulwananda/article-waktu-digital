'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, History, CreditCard, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const clientNavItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Generate Article',
    href: '/dashboard/generate',
    icon: FileText,
  },
  {
    title: 'Article History',
    href: '/dashboard/articles',
    icon: History,
  },
  {
    title: 'Transactions',
    href: '/dashboard/my-transactions',
    icon: CreditCard,
  },
  {
    title: 'Billing',
    href: '/dashboard/billing',
    icon: Settings,
  },
];

export function ClientSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {clientNavItems.map((item) => {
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
