import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, PenTool, Bot, TrendingUp, Sparkles, Eye, Clock } from 'lucide-react';
import React from 'react';

const productIcons: { [key: string]: React.ReactNode } = {
  "prod-1": <Code className="h-6 w-6 text-white" />,
  "prod-2": <PenTool className="h-6 w-6 text-white" />,
  "prod-3": <Bot className="h-6 w-6 text-white" />,
};

const featureIcons: { [key: string]: React.ReactNode } = {
  "prod-1": <TrendingUp className="mr-1 h-4 w-4" />,
  "prod-2": <Sparkles className="mr-1 h-4 w-4" />,
  "prod-3": <Clock className="mr-1 h-4 w-4" />,
}

const featureText: { [key: string]: string } = {
    "prod-1": "99.9% uptime",
    "prod-2": "AI-powered insights",
    "prod-3": "24/7 Support",
}

const backgroundImages: { [key: string]: string } = {
    "prod-1": "https://images.unsplash.com/photo-1635776062360-af423602aff3?w=800&q=80",
    "prod-2": "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?w=800&q=80",
    "prod-3": "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=800&q=80",
}

export function ProductShowcase() {
  return (
    <section id="products" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Suite of Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our tools, crafted to solve your most pressing business challenges.
          </p>
        </div>
        <div className="mx-auto mt-16 grid w-full max-w-7xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link href={`/products/${product.id}`} key={product.id} className="group cursor-pointer">
                <div
                    className="relative transform overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 group-hover:scale-105 hover:shadow-xl h-full flex flex-col"
                    style={{
                        backgroundImage: `url(${backgroundImages[product.id] || 'https://images.unsplash.com/photo-1635776062360-af423602aff3?w=800&q=80'})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-300"></div>
                    <div className="relative flex-grow flex flex-col justify-between">
                        <div>
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                {productIcons[product.id] || <Code className="h-6 w-6 text-white" />}
                            </div>
                            <h3 className="mb-2 font-sans text-xl font-medium text-white">
                                {product.name}
                            </h3>
                            <p className="mb-4 font-sans text-sm text-white/80">
                                {product.tagline}
                            </p>
                        </div>
                        <div className="flex items-center text-white/60 mt-auto pt-4">
                            {featureIcons[product.id] || <TrendingUp className="mr-1 h-4 w-4" />}
                            <span className="font-sans text-xs">{featureText[product.id] || "High performance"}</span>
                        </div>
                    </div>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
