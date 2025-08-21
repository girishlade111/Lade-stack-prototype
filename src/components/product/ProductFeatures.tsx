import type { Product } from '@/lib/products';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type ProductFeaturesProps = {
  product: Product;
};

export function ProductFeatures({ product }: ProductFeaturesProps) {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Core Features</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to succeed, all in one platform.
          </p>
        </div>
        <div className="mt-16 max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-base leading-7 text-muted-foreground">
                {product.features.map((feature) => (
                  <div key={feature} className="relative pl-9">
                    <dt className="inline font-semibold text-foreground">
                      <CheckCircle2 className="absolute left-1 top-1 h-5 w-5 text-primary" aria-hidden="true" />
                      {feature}
                    </dt>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
