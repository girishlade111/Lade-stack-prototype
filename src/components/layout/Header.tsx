"use client";

import React, { useEffect, useState } from 'react';
import { Home, Package, Users, Bot, UserPlus } from 'lucide-react';
import { AnimeNavBar } from '@/components/ui/anime-navbar';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: "/", name: "Home", icon: Home },
  { href: "/products", name: "Products", icon: Package },
  { href: "/#clients", name: "Clients", icon: Users },
  { href: "/tagline-generator", name: "AI Generator", icon: Bot },
  { href: "/signup", name: "Sign Up", icon: UserPlus },
];

export function Header() {
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState("Home");

  useEffect(() => {
    const currentItem = navItems.find(item => {
      if (item.href === "/") return pathname === "/";
      if (item.href.startsWith("/#")) {
          // This won't work reliably for hash links on server/initial load,
          // but we can handle it on the client side if needed.
          // For now, we'll just check the path.
          return false;
      }
      return pathname.startsWith(item.href);
    });

    if (currentItem) {
      setActiveItem(currentItem.name);
    } else {
        // Fallback for paths not in nav, like /products/[id]
        if (pathname.startsWith('/products')) {
            setActiveItem("Products");
        } else {
          // Check for hash links on client side
          if (typeof window !== 'undefined') {
            const hash = window.location.hash;
            const itemFromHash = navItems.find(item => item.href.endsWith(hash));
            if(itemFromHash) {
              setActiveItem(itemFromHash.name);
            } else {
              setActiveItem("Home"); // Default to home
            }
          } else {
            setActiveItem("Home");
          }
        }
    }
  }, [pathname]);

  const navLinks = navItems.map(item => ({...item, url: item.href}));

  return (
    <header className="sticky top-0 z-50 w-full">
        <AnimeNavBar items={navLinks} defaultActive={activeItem} />
    </header>
  );
}
