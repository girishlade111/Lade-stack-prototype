import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Lamp } from "@/components/landing/Lamp";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { Video } from "@/components/landing/Video";
import { ImageGallery } from "@/components/landing/ImageGallery";

export default function Home() {
  return (
    <>
      <Hero />
      <Video />
      <About />
      <Lamp />
      <ProductShowcase />
      <Testimonials />
      <Pricing />
      <ImageGallery />
    </>
  );
}
