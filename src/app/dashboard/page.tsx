'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useCart } from '@/hooks/use-cart';
import { useUser } from '@/firebase';
import { ShoppingCart, Package, UserCog, Ghost } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useAdmin } from '@/hooks/use-admin';

export default function DashboardPage() {
  const { cartCount, total } = useCart();
  const { user, isUserLoading } = useUser();
  const { isAdmin } = useAdmin();

  if (isUserLoading) {
    return (
      <div className="space-y-8">
        <div className="mb-8">
          <Skeleton className="h-9 w-64 mb-2" />
          <Skeleton className="h-5 w-80" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cart Items</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-7 w-10" />
              <Skeleton className="h-4 w-32 mt-1" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cart Total</CardTitle>
              <span className="text-muted-foreground font-bold text-lg">₹</span>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-7 w-24" />
              <Skeleton className="h-4 w-32 mt-1" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
        <div className="text-center py-16">
            <Ghost className="mx-auto h-16 w-16 text-muted-foreground" />
            <h1 className="text-3xl font-headline font-bold mt-4">Please log in</h1>
            <p className="text-muted-foreground mt-2">You need to be logged in to view this page.</p>
            <Button asChild className="mt-4">
                <Link href="/login">Login</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Welcome back, {user.displayName || 'User'}!</h1>
        <p className="text-muted-foreground">Here's a quick overview of your account.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cart Items</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cartCount}</div>
            <p className="text-xs text-muted-foreground">Total items in your cart</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cart Total</CardTitle>
             <span className="text-muted-foreground font-bold text-lg">₹</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{total.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Current value of your cart</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
            <CardDescription>Get started with your shopping or manage your account.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
            <Button asChild>
                <Link href="/shop"><Package className="mr-2 h-4 w-4"/> Browse Shop</Link>
            </Button>
            <Button variant="secondary" asChild>
                <Link href="/cart"><ShoppingCart className="mr-2 h-4 w-4"/> View Cart</Link>
            </Button>
            {isAdmin && (
                <Button variant="secondary" asChild>
                    <Link href="/admin"><UserCog className="mr-2 h-4 w-4"/> Admin Panel</Link>
                </Button>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
