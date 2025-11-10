'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { CheckoutBreadcrumb } from '@/components/checkout/breadcrumb';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <CheckoutBreadcrumb activeStep="done" />
        <div className="flex flex-col items-center justify-center text-center mt-16">
            <Card className="max-w-lg">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50 mb-4">
                        <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-3xl font-headline font-bold">Thank You for Your Order!</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground">
                        Your payment was successful and your order is confirmed.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mb-2">A confirmation email with your order details has been sent to your email address.</p>
                    <p className="text-sm text-muted-foreground">Order #APNA-123456789</p>
                    <div className="mt-6 flex justify-center gap-4">
                        <Button asChild>
                            <Link href="/shop">Continue Shopping</Link>
                        </Button>
                         <Button asChild variant="outline">
                            <Link href="/dashboard">View My Orders</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}