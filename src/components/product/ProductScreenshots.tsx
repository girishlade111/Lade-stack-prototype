import type { Product } from '@/lib/products';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type ProductScreenshotsProps = {
  product: Product;
};

export function ProductScreenshots({ product }: ProductScreenshotsProps) {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">See It in Action</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get a glimpse of the powerful and intuitive interface of {product.name}.
          </p>
        </div>
        <div className="mt-16">
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {product.screenshot_urls.map((url, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0 aspect-video relative">
                      <Image
                        src={url}
                        alt={`${product.name} screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                        data-ai-hint="software interface"
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
