import Image from "next/image";

export function ImageGallery() {
  const images = [
    {
      src: "https://placehold.co/600x400.png",
      alt: "Placeholder image 1",
      hint: "abstract technology",
    },
    {
      src: "https://placehold.co/400x600.png",
      alt: "Placeholder image 2",
      hint: "modern office",
    },
    {
      src: "https://placehold.co/600x400.png",
      alt: "Placeholder image 3",
      hint: "team collaboration",
    },
    {
      src: "https://placehold.co/600x400.png",
      alt: "Placeholder image 4",
      hint: "data analytics",
    },
    {
      src: "https://placehold.co/400x600.png",
      alt: "Placeholder image 5",
      hint: "software interface",
    },
    {
      src: "https://placehold.co/600x400.png",
      alt: "Placeholder image 6",
      hint: "cloud computing",
    },
  ];

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Visually Stunning Showcase
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A glimpse into the beautiful and functional interfaces of our products.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="grid gap-4">
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[0].src}
                alt={images[0].alt}
                width={600}
                height={400}
                data-ai-hint={images[0].hint}
              />
            </div>
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[1].src}
                alt={images[1].alt}
                width={400}
                height={600}
                data-ai-hint={images[1].hint}
              />
            </div>
          </div>
          <div className="grid gap-4">
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[2].src}
                alt={images[2].alt}
                width={600}
                height={400}
                data-ai-hint={images[2].hint}
              />
            </div>
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[3].src}
                alt={images[3].alt}
                width={600}
                height={400}
                data-ai-hint={images[3].hint}
              />
            </div>
          </div>
          <div className="grid gap-4">
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[4].src}
                alt={images[4].alt}
                width={400}
                height={600}
                data-ai-hint={images[4].hint}
              />
            </div>
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[5].src}
                alt={images[5].alt}
                width={600}
                height={400}
                data-ai-hint={images[5].hint}
              />
            </div>
          </div>
           <div className="grid gap-4">
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[0].src}
                alt={images[0].alt}
                width={600}
                height={400}
                data-ai-hint={images[0].hint}
              />
            </div>
            <div>
              <Image
                className="h-auto max-w-full rounded-lg"
                src={images[1].src}
                alt={images[1].alt}
                width={400}
                height={600}
                data-ai-hint={images[1].hint}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
