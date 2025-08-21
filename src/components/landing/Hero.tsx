import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { BackgroundPaths } from '@/components/ui/background-paths';

export function Hero() {
  return (
    <section className="relative bg-background">
      <BackgroundPaths>
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Powerful Developer Tools, Simplified.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
          We build powerful, intuitive, and scalable SaaS solutions to help your business thrive in the digital age.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="/products">
              Explore Products <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="link" size="lg" className="text-foreground">
            <Link href="/#about">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </Button>
        </div>
      </BackgroundPaths>
    </section>
  );
}
