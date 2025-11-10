'use client'

import { useCart } from '@/hooks/use-cart';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';

interface OrderSummaryProps {
    shippingCost: number;
    isEditable?: boolean;
}

export function OrderSummary({ shippingCost, isEditable = false }: OrderSummaryProps) {
    const { cartItems, subtotal, discount, appliedPromo } = useCart();
    const finalTotal = subtotal - discount + shippingCost;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline">Order Summary</CardTitle>
                {isEditable && (
                     <Button variant="link" asChild className="p-0 h-auto">
                        <Link href="/cart">Edit Cart</Link>
                    </Button>
                )}
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-4">
                            <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted shrink-0">
                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="flex-grow min-w-0">
                                <p className="font-medium truncate">{item.name}</p>
                                <p className="text-sm text-muted-foreground">₹{item.price.toFixed(2)}</p>
                            </div>
                            <p className="font-medium shrink-0">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <Separator />
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    {appliedPromo && (
                        <div className="flex justify-between text-primary">
                            <span className="text-muted-foreground">Discount ({appliedPromo.code})</span>
                            <span>-₹{discount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>₹{shippingCost.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Taxes</span>
                        <span>Calculated at next step</span>
                    </div>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>₹{finalTotal.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
    )
}