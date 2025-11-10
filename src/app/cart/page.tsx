'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { CartItem } from '@/lib/types';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartCount, subtotal, total, appliedPromo, applyPromoCode, removePromoCode, discount } = useCart();
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const { toast } = useToast();

  const handleApplyPromo = () => {
    const resultMessage = applyPromoCode(promoCodeInput);
    const isSuccess = resultMessage.startsWith('Yay!');
    toast({
      title: isSuccess ? "Promo Applied!" : "Error",
      description: resultMessage,
      variant: isSuccess ? 'default' : 'destructive',
    });
    if (isSuccess) {
      setPromoCodeInput('');
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <h1 className="text-4xl font-headline font-bold tracking-tighter mb-8">Your Cart</h1>
      
      {cartCount === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
          <h2 className="mt-6 text-2xl font-semibold font-headline">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
          <Button asChild className="mt-6">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {cartItems.map(item => (
                <CartItemRow key={item.id} item={item} onRemove={removeFromCart} onUpdate={updateQuantity} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-primary">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                
                <Separator />

                {!appliedPromo ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Have a promo code?</p>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Promo Code" 
                        value={promoCodeInput}
                        onChange={(e) => setPromoCodeInput(e.target.value)}
                      />
                      <Button onClick={handleApplyPromo}>Apply</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center bg-muted p-3 rounded-md">
                      <div>
                        <p className="text-sm font-semibold text-primary">Promo Applied!</p>
                        <p className="text-sm font-bold">{appliedPromo.code}</p>
                      </div>
                    <Button variant="ghost" size="icon" onClick={removePromoCode} aria-label="Remove promo code">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}

              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" asChild>
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}


function CartItemRow({ item, onRemove, onUpdate }: { item: CartItem, onRemove: (id: string) => void, onUpdate: (id: string, qty: number) => void }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <div className="relative h-24 w-24 rounded-md overflow-hidden bg-muted">
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        </div>
        <div className="flex-grow">
          <Link href={`/shop/${item.slug}`} className="font-semibold hover:text-primary">{item.name}</Link>
          <p className="text-muted-foreground">₹{item.price.toFixed(2)}</p>
          <div className="flex items-center gap-2 mt-2">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => onUpdate(item.id, item.quantity - 1)}>-</Button>
            <Input 
              type="number" 
              className="w-16 h-8 text-center" 
              value={item.quantity}
              onChange={(e) => onUpdate(item.id, parseInt(e.target.value, 10))}
              min="1"
            />
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => onUpdate(item.id, item.quantity + 1)}>+</Button>
          </div>
        </div>
        <div className="flex flex-col items-end justify-between self-stretch">
          <p className="font-semibold text-lg">₹{(item.price * item.quantity).toFixed(2)}</p>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => onRemove(item.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
