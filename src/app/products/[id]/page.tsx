import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { products, type Product } from '@/lib/products';
import { ProductHero } from '@/components/product/ProductHero';
import { ProductFeatures } from '@/components/product/ProductFeatures';
import { ProductScreenshots } from '@/components/product/ProductScreenshots';
import { Pricing } from '@/components/product/Pricing';
import { FAQ } from '@/components/product/FAQ';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - SaaS Showcase`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductHero product={product} />
      <ProductFeatures product={product} />
      <ProductScreenshots product={product} />
      <Pricing product={product} />
      <FAQ product={product} />
    </>
  );
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
