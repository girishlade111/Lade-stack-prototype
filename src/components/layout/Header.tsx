"use client";

import React from 'react';
import { Home, Package, Users, Bot, UserPlus } from 'lucide-react';
import { AnimeNavBar } from '@/components/ui/anime-navbar';

const navItems = [
  { href: "/", name: "Home", icon: Home, url: "/" },
  { href: "/products", name: "Products", icon: Package, url: "/products" },
  { href: "/#clients", name: "Clients", icon: Users, url: "/#clients" },
  { href: "/tagline-generator", name: "AI Generator", icon: Bot, url: "/tagline-generator" },
  { href: "/signup", name: "Sign Up", icon: UserPlus, url: "/signup" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full">
        <AnimeNavBar items={navItems} defaultActive="Home" />
    </header>
  );
}
