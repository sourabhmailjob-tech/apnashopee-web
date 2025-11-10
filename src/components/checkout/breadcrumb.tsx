'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const steps = [
  { id: 'cart', name: 'Cart' },
  { id: 'shipping', name: 'Shipping' },
  { id: 'payment', name: 'Payment' },
  { id: 'done', name: 'Done' },
];

interface CheckoutBreadcrumbProps {
  activeStep: 'cart' | 'shipping' | 'payment' | 'done';
}

export function CheckoutBreadcrumb({ activeStep }: CheckoutBreadcrumbProps) {
  const activeIndex = steps.findIndex(step => step.id === activeStep);

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : '')}>
            {stepIdx < activeIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-primary" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                  <Check className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
              </>
            ) : stepIdx === activeIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                </div>
                 <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-primary whitespace-nowrap">{step.name}</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-background">
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-muted-foreground whitespace-nowrap">{step.name}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}