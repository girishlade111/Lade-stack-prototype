import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Lamp } from "@/components/landing/Lamp";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { Testimonials } from "@/components/landing/Testimonials";
import { NewsletterForm } from "@/components/landing/NewsletterForm";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Lamp />
      <ProductShowcase />
      <Testimonials />
      <NewsletterForm />
    </>
  );
}
