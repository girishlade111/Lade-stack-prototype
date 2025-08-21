import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { Testimonials } from "@/components/landing/Testimonials";
import { NewsletterForm } from "@/components/landing/NewsletterForm";
import { Pricing as PricingSection } from '@/components/product/Pricing';
import { products } from "@/lib/products";

export default function PricingPage() {
  return (
    <>
        <div className="py-24 sm:py-32">
            <div className="max-w-2xl mx-auto text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Pricing</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Choose the plan that's right for you.
                </p>
            </div>
        </div>
      {products.map((product) => (
        <div key={product.id} className="border-b">
            <h3 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center py-8">{product.name}</h3>
            <PricingSection product={product} />
        </div>
      ))}
      <Testimonials />
      <NewsletterForm />
    </>
  );
}
