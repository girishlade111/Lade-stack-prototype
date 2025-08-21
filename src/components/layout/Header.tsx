"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { products } from "@/lib/products";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/#about", label: "About" },
  { href: "/#clients", label: "Clients" },
  { href: "/tagline-generator", label: "AI Tagline Generator", isAI: true },
];

export function Header() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile: boolean) => (
    navLinks.map((link) => (
      link.label === "Products" ? (
        <DropdownMenu key={link.href}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="link"
              className={cn(
                "text-base font-medium transition-colors hover:text-primary",
                pathname.startsWith(link.href)
                  ? "text-primary"
                  : "text-muted-foreground",
                isMobile && "justify-start w-full text-lg p-0"
              )}
            >
              Products
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {products.map((product) => (
              <DropdownMenuItem key={product.id} asChild>
                <Link href={`/products/${product.id}`}>{product.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "flex items-center gap-2 text-base font-medium transition-colors hover:text-primary",
            pathname === link.href ? "text-primary" : "text-muted-foreground",
            isMobile && "text-lg"
          )}
        >
          {link.isAI && <Bot className="h-5 w-5" />}
          {link.label}
        </Link>
      )
    ))
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary">
            <rect width="256" height="256" fill="none"></rect>
            <path d="M128,24a104,104,0,1,0,104,104A104.2,104.2,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a48,48,0,0,1-48,48Z" fill="currentColor"></path>
          </svg>
          <span className="font-headline text-xl font-bold">SaaS Showcase</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {renderNavLinks(false)}
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary">
                    <rect width="256" height="256" fill="none"></rect>
                    <path d="M128,24a104,104,0,1,0,104,104A104.2,104.2,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a48,48,0,0,1-48,48Z" fill="currentColor"></path>
                  </svg>
                  <span className="font-headline text-xl font-bold">SaaS Showcase</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {renderNavLinks(true)}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
