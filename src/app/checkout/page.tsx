'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ShippingAddressForm } from '@/components/checkout/shipping-address-form';
import { OrderSummary } from '@/components/checkout/order-summary';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { User as UserIcon, LogIn, Truck } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useRouter } from 'next/navigation';
import { CheckoutBreadcrumb } from '@/components/checkout/breadcrumb';

export default function CheckoutPage() {
  const { user, isUserLoading } = useUser();
  const { cartCount } = useCart();
  const [isGuest, setIsGuest] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const router = useRouter();
  
  if (cartCount === 0 && !isUserLoading) {
    router.push('/shop');
    return null;
  }

  const shippingCost = shippingMethod === 'standard' ? 50 : 150;

  if (isUserLoading) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-8">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <div className="md:col-span-1">
            <Skeleton className="h-72 w-full" />
          </div>
        </div>
      </div>
    );
  }
  
  const showAuthOptions = !user && !isGuest;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <CheckoutBreadcrumb activeStep="shipping" />
      <h1 className="text-4xl font-headline font-bold tracking-tighter mb-8 mt-8">Checkout</h1>
      <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-8">
          {showAuthOptions ? (
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                        <UserIcon className="h-6 w-6" />
                        How would you like to continue?
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <Alert>
                        <LogIn className="h-4 w-4"/>
                        <AlertTitle className="font-bold">Sign In or Sign Up</AlertTitle>
                        <AlertDescription>
                           Save your addresses and view your order history.
                        </AlertDescription>
                        <div className="mt-4 flex gap-2">
                             <Button asChild className="w-full">
                                <Link href="/login?redirect=/checkout">Sign In</Link>
                            </Button>
                            <Button asChild variant="secondary" className="w-full">
                                <Link href="/signup?redirect=/checkout">Sign Up</Link>
                            </Button>
                        </div>
                    </Alert>
                    <Alert>
                        <UserIcon className="h-4 w-4"/>
                        <AlertTitle className="font-bold">Continue as Guest</AlertTitle>
                        <AlertDescription>
                           You can create an account later.
                        </AlertDescription>
                         <Button onClick={() => setIsGuest(true)} className="mt-4 w-full">
                            Guest Checkout
                        </Button>
                    </Alert>
                </CardContent>
            </Card>
          ) : (
            <>
              <ShippingAddressForm user={user} />
              
              <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Truck className="h-5 w-5" />
                        Shipping Method
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <RadioGroup value={shippingMethod} onValueChange={setShippingMethod} className="space-y-4">
                        <Label htmlFor="shipping-standard" className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50 has-[input:checked]:border-primary has-[input:checked]:bg-primary/5">
                            <div className="flex items-center gap-4">
                                <RadioGroupItem value="standard" id="shipping-standard" />
                                <div>
                                    <p className="font-semibold">Standard Shipping</p>
                                    <p className="text-sm text-muted-foreground">5-7 business days</p>
                                </div>
                            </div>
                            <span className="font-semibold">₹50.00</span>
                        </Label>
                        <Label htmlFor="shipping-express" className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50 has-[input:checked]:border-primary has-[input:checked]:bg-primary/5">
                            <div className="flex items-center gap-4">
                                <RadioGroupItem value="express" id="shipping-express" />
                                <div>
                                    <p className="font-semibold">Express Shipping</p>
                                    <p className="text-sm text-muted-foreground">1-2 business days</p>
                                </div>
                            </div>
                            <span className="font-semibold">₹150.00</span>
                        </Label>
                    </RadioGroup>
                </CardContent>
              </Card>
            </>
          )}

        </div>

        <div className="lg:col-span-1">
          <OrderSummary shippingCost={shippingCost} />
           <div className="mt-8">
               <Button asChild className="w-full" size="lg" disabled={showAuthOptions}>
                   <Link href="/payment">Proceed to Payment</Link>
               </Button>
           </div>
        </div>
      </div>
    </div>
  );
}