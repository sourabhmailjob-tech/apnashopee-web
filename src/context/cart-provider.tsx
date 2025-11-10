"use client";

import React, { createContext, useState, useEffect } from 'react';
import type { CartItem, PromoCode } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { products as allProducts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  total: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => string;
  removePromoCode: () => void;
  discount: number;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
      const storedPromo = localStorage.getItem('promo');
      if (storedPromo) {
        setAppliedPromo(JSON.parse(storedPromo));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, [cartItems]);
  
  useEffect(() => {
    try {
      if (appliedPromo) {
        localStorage.setItem('promo', JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem('promo');
      }
    } catch (error) {
      console.error("Failed to save promo to localStorage", error);
    }
  }, [appliedPromo]);

  const addToCart = (productId: string, quantity: number) => {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    if (product.stock < quantity) {
      toast({ title: "Not enough stock!", description: `Only ${product.stock} items left.`, variant: 'destructive' });
      return;
    }
    
    const image = PlaceHolderImages.find(img => img.id === product.imageId);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if(product.stock < newQuantity) {
            toast({ title: "Not enough stock!", description: `Cannot add ${quantity} more. Only ${product.stock - existingItem.quantity} left.`, variant: 'destructive' });
            return prevItems;
        }
        toast({ title: "Added to cart", description: `${product.name} has been updated in your cart.` });
        return prevItems.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        );
      }
      toast({ title: "Added to cart", description: `${product.name} has been added to your cart.` });
      return [...prevItems, { id: product.id, name: product.name, price: product.price, quantity, image: image?.imageUrl || '', slug: product.slug }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    toast({ title: "Item removed", description: "The item has been removed from your cart." });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const product = allProducts.find(p => p.id === productId);
    if(product && product.stock < quantity) {
      toast({ title: "Not enough stock!", description: `Only ${product.stock} items available.`, variant: 'destructive' });
      return;
    }

    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const applyPromoCode = (code: string): string => {
    // This is where you'd fetch from your backend in a real app
    const availablePromos: PromoCode[] = require('@/lib/data').promoCodes;
    const promo = availablePromos.find(p => p.code.toUpperCase() === code.toUpperCase());

    if (!promo) {
      return "Oops! That code doesn't seem valid 😔";
    }
    if (new Date(promo.expiryDate) < new Date()) {
      return "Oops! That code has expired 😔";
    }
    if (promo.used >= promo.usageLimit) {
      return "Oops! This code has reached its usage limit 😔";
    }
    if (subtotal < promo.minOrder) {
      return `You need to spend at least ₹${promo.minOrder} to use this code.`;
    }

    setAppliedPromo(promo);
    const savedAmount = promo.type === 'flat' ? promo.value : (subtotal * (promo.value / 100));
    return `Yay! Promo applied successfully 🎉 You saved ₹${savedAmount.toFixed(2)}!`;
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    toast({ title: "Promo code removed" });
  };

  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === 'percentage') {
      discount = subtotal * (appliedPromo.value / 100);
    } else {
      discount = appliedPromo.value;
    }
  }

  const total = subtotal - discount;

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, subtotal, total, appliedPromo, applyPromoCode, removePromoCode, discount }}>
      {children}
    </CartContext.Provider>
  );
};
