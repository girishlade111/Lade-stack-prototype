import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { name: "GitHub", icon: Github, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="bg-background/80 border-t border-border/40">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary">
                <rect width="256" height="256" fill="none"></rect>
                <path d="M128,24a104,104,0,1,0,104,104A104.2,104.2,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a48,48,0,0,1-48,48Z" fill="currentColor"></path>
              </svg>
            <span className="font-headline text-xl font-bold">SaaS Showcase</span>
          </Link>
          <p className="max-w-md mx-auto mt-4 text-muted-foreground">
            Innovative solutions to power your business. Explore our suite of SaaS products designed for modern teams.
          </p>
          <div className="flex justify-center mt-6">
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <hr className="my-6 border-border" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} SaaS Showcase. All Rights Reserved.</p>
          <div className="flex mt-4 sm:mt-0 -mx-2">
            <Link href="/#about" className="px-2 text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/products" className="px-2 text-sm text-muted-foreground hover:text-primary transition-colors">Products</Link>
            <Link href="/tagline-generator" className="px-2 text-sm text-muted-foreground hover:text-primary transition-colors">AI Generator</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
