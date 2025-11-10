
'use client'

import { useState, useCallback, useEffect } from 'react'
import type { UseEmblaCarouselType } from 'embla-carousel-react'

export const useCarouselDots = () => {
  const [emblaApi, setEmblaApi] = useState<UseEmblaCarouselType[1] | undefined>(undefined);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    // Initial select
    onSelect();
  }, [emblaApi, setScrollSnaps, onSelect]);

  return { selectedIndex, scrollSnaps, onDotButtonClick, emblaApi: setEmblaApi };
};

