import { TaglineGenerator } from '@/components/TaglineGenerator';

export default function TaglineGeneratorPage() {
  return (
    <div className="container mx-auto px-6 py-16 sm:py-24 flex flex-col items-center">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          AI-Powered Tagline Generator
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
          Craft the perfect, emotionally resonant tagline for your product. Describe your product and let our AI do the magic.
        </p>
      </div>
      <div className="mt-16 w-full max-w-2xl">
        <TaglineGenerator />
      </div>
    </div>
  );
}
