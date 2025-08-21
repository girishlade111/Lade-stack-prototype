import { Zap, ShieldCheck, Users } from 'lucide-react';

const brandFeatures = [
  {
    name: 'Innovation at Core',
    description: 'We leverage the latest in AI and cloud technology to build tools that are not just smart, but revolutionary.',
    icon: Zap,
  },
  {
    name: 'Built for Security',
    description: 'Your data security is our top priority. Our platforms are built with enterprise-grade security standards.',
    icon: ShieldCheck,
  },
  {
    name: 'User-Centric Design',
    description: 'We believe powerful software can also be beautiful and intuitive. Our focus is on creating seamless user experiences.',
    icon: Users,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why Choose Us?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our commitment to excellence is reflected in every product we create.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {brandFeatures.map((feature) => (
            <div key={feature.name} className="text-center p-8 bg-card rounded-lg shadow-lg">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-headline text-xl font-semibold leading-7 text-foreground">{feature.name}</h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
