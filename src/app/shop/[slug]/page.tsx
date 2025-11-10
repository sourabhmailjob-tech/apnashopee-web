'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = products.find(p => p.slug === params.slug);
  if (!product) {
    notFound();
  }
  
  const category = categories.find(c => c.id === product.categoryId);
  const image = PlaceHolderImages.find(img => img.id === product.imageId);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (value > 0) {
      setQuantity(value);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square rounded-lg overflow-hidden bg-card p-4">
          {image && (
            <div className="relative w-full h-full">
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-contain"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          {category && <Link href={`/shop?category=${category.slug}`} className="text-sm font-medium text-primary hover:underline">{category.name}</Link>}
          <h1 className="text-4xl font-headline font-bold tracking-tight mt-2">{product.name}</h1>
          <p className="mt-4 text-muted-foreground text-lg">{product.description}</p>
          
          <Separator className="my-6" />

          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-bold font-headline">₹{product.price.toFixed(2)}</span>
            {product.stock > 0 ? (
                <Badge variant={product.stock < 10 ? 'destructive' : 'default'}>
                  {product.stock < 10 ? `Low Stock: ${product.stock} left` : 'In Stock'}
                </Badge>
            ) : (
                <Badge variant="outline">Out of Stock</Badge>
            )}
          </div>
          
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</Button>
              <Input 
                type="number" 
                className="w-16 text-center" 
                value={quantity}
                onChange={handleQuantityChange}
                min="1"
                max={product.stock}
              />
              <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</Button>
            </div>
            <Button size="lg" onClick={() => addToCart(product.id, quantity)} disabled={product.stock <= 0}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
