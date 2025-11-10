'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ApnaShopeeIcon } from '@/components/icons';
import { useUser } from '@/firebase';

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { user } = useUser();

  return (
    <div className="flex items-center space-x-4 lg:space-x-6">
      <Link href="/" className="flex items-center space-x-2">
        <ApnaShopeeIcon className="h-6 w-6 text-primary" />
        <span className="font-bold font-headline text-lg">ApnaShopee</span>
      </Link>
      <nav
        className={cn('hidden md:flex items-center space-x-4 lg:space-x-6', className)}
        {...props}
      >
        <Link
          href="/shop"
          className="text-sm font-medium transition-colors hover:text-primary"
        >
          Shop
        </Link>
        {user && (
          <Link
            href="/dashboard"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Dashboard
          </Link>
        )}
      </nav>
    </div>
  );
}
