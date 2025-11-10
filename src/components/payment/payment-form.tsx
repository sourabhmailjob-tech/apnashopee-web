'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, AlertCircle, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/hooks/use-cart';

const paymentSchema = z.object({
  nameOnCard: z.string().min(2, 'Name is too short.'),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

export function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const { toast } = useToast();
  const { clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      nameOnCard: '',
    },
  });

  const onSubmit = async (data: PaymentFormValues) => {
    if (!stripe || !elements) {
      setErrorMessage('Payment system is not ready. Please refresh the page.');
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
        setErrorMessage('Card details could not be found. Please try again.');
        return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: data.nameOnCard,
      },
    });

    if (error) {
      setErrorMessage(error.message || "An unexpected error occurred.");
      setIsLoading(false);
      return;
    }

    // In a real app, you would send paymentMethod.id to your server
    // to confirm the payment. For this demo, we'll simulate success.
    console.log('PaymentMethod:', paymentMethod);

    // Simulate server processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
        title: "Payment Successful!",
        description: "Your order has been placed.",
    });

    clearCart();
    router.push('/order-confirmation');
  };
  
  const cardElementOptions = {
    style: {
        base: {
            color: 'hsl(var(--foreground))',
            fontFamily: 'Inter, sans-serif',
            fontSmoothing: 'antialiased',
            fontSize: '16px',
            '::placeholder': {
                color: 'hsl(var(--muted-foreground))',
            },
        },
        invalid: {
            color: 'hsl(var(--destructive))',
            iconColor: 'hsl(var(--destructive))',
        },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
         <Button variant="outline" className="w-full h-12 bg-black text-white hover:bg-gray-800 hover:text-white">
            <span className="font-bold text-lg"></span> Pay
        </Button>
        <Button variant="outline" className="w-full h-12">Pay with Google</Button>
        <Button variant="outline" className="w-full h-12 bg-[#ffc439] hover:bg-[#f7b520] text-blue-900 font-bold">
            PayPal
        </Button>
      </div>

      <div className="flex items-center">
        <Separator className="flex-grow" />
        <span className="mx-4 text-sm text-muted-foreground">OR</span>
        <Separator className="flex-grow" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="nameOnCard"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name on Card</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div>
            <FormLabel>Card Details</FormLabel>
            <div className="mt-2 border rounded-md p-3 bg-background">
                <CardElement options={cardElementOptions} />
            </div>
          </div>
          
          {errorMessage && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

            <div className="flex items-center text-sm text-muted-foreground">
                <Lock className="mr-2 h-4 w-4" />
                Your payment is encrypted & secure.
            </div>

          <Button type="submit" className="w-full h-12 rounded-full font-headline text-lg" disabled={isLoading || !stripe}>
            {isLoading ? 'Processing...' : 'Complete Purchase'}
            <Heart className="ml-2 h-5 w-5 fill-current" />
          </Button>
        </form>
      </Form>
    </div>
  );
}