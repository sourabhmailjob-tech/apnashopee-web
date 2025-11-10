'use client';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { CheckoutBreadcrumb } from '@/components/checkout/breadcrumb';
import { OrderSummary } from '@/components/checkout/order-summary';
import Link from 'next/link';
import { PaymentForm } from '@/components/payment/payment-form';

// IMPORTANT: Replace with your actual publishable key
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_KEY_HERE');


export default function PaymentPage() {
  const { cartCount } = useCart();
  // Assume a fixed shipping cost for now
  const shippingCost = 50; 

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12 text-center">
        <h1 className="text-2xl font-headline">Your cart is empty.</h1>
        <Button asChild className="mt-4">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <div className="min-h-screen bg-gray-50 dark:bg-background">
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
            <CheckoutBreadcrumb activeStep="payment" />
            <div className="text-center my-8">
                <p className="text-lg text-muted-foreground">Almost there! Your items are waiting ❤️</p>
            </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Right Column (becomes top on mobile) */}
            <div className="lg:order-last">
              <h2 className="text-2xl font-headline font-semibold mb-4">Payment Details</h2>
              <PaymentForm />
            </div>

            {/* Left Column (becomes bottom on mobile) */}
            <div className="lg:order-first">
              <h2 className="text-2xl font-headline font-semibold mb-4">Order Summary</h2>
              <OrderSummary shippingCost={shippingCost} isEditable />
            </div>

          </div>
        </div>
      </div>
    </Elements>
  );
}