import type { Product } from '@/lib/products';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

type ProductHeroProps = {
  product: Product;
};

export function ProductHero({ product }: ProductHeroProps) {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="container mx-auto px-6 text-center">
        <Image src={product.logo} alt={`${product.name} logo`} width={80} height={80} className="mx-auto mb-6 rounded-2xl" />
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          {product.name}
        </h1>
        <p className="mt-6 text-xl leading-8 text-muted-foreground max-w-3xl mx-auto">
          {product.tagline}
        </p>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {product.description}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href={product.cta_link}>{product.cta_text}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
