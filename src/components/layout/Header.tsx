"use client";

import { Home, Package, Users, Bot, UserPlus, DollarSign } from 'lucide-react';
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";

const navItems: NavItem[] = [
  { href: "/", name: "Home", icon: Home },
  { href: "/products", name: "Products", icon: Package },
  { href: "/pricing", name: "Pricing", icon: DollarSign },
  { href: "/#clients", name: "Clients", icon: Users },
  { href: "/tagline-generator", name: "AI Generator", icon: Bot },
  { href: "/signup", name: "Sign Up", icon: UserPlus },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full">
        <NavBar items={navItems} />
    </header>
  );
}
