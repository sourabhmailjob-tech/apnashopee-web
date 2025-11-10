'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { useCart } from '@/hooks/use-cart';

interface ProductCardProps {
  product: Product;
  image: ImagePlaceholder;
}

export default function ProductCard({ product, image }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <Link href={`/shop/${product.slug}`}>
        <CardHeader className="p-0">
          <div className="aspect-square relative">
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        </CardHeader>
      </Link>
      <CardContent className="p-4 flex-grow">
        <Link href={`/shop/${product.slug}`}>
          <CardTitle className="text-lg font-headline hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
        </Link>
        <p className="mt-2 text-2xl font-bold font-headline">₹{product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={() => addToCart(product.id, 1)} className="w-full">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
