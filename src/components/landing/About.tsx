import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Story: From a Simple Idea to a Suite of Solutions</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              SaaS Showcase was born from a passion for solving complex problems with elegant technology. We saw a need for smarter, more integrated tools that empower teams, not hinder them.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Our journey started with a single product and a dedicated team. Today, we offer a comprehensive suite of SaaS solutions, each designed with our core philosophy in mind: power, simplicity, and a relentless focus on the user experience.
            </p>
          </div>
          <div className="w-full h-80 lg:h-96 relative rounded-xl shadow-2xl overflow-hidden">
            <Image
              src="https://placehold.co/600x400.png"
              alt="A team of developers collaborating"
              fill
              className="object-cover"
              data-ai-hint="team collaboration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
