"use client";

import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const MediaContent = () => {
  return (
    <div className="max-w-4xl mx-auto text-foreground p-8">
      <h2 className="text-4xl font-bold mb-6 text-center">
        Transforming Ideas into Reality
      </h2>
      <p className="text-lg mb-8 text-center text-muted-foreground">
        Our powerful SaaS solutions are designed to streamline your workflow, boost productivity, and drive growth. Discover how we can help you achieve your business goals with cutting-edge technology and unparalleled support.
      </p>
      <div className="flex justify-center">
        <Button asChild size="lg">
            <Link href="/products">Explore Our Products</Link>
        </Button>
      </div>
    </div>
  );
};


export function Video() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1280&q=80"
        bgImageSrc="https://images.unsplash.com/photo-1487058792275-0ad482226a24?w=1920&q=80"
        title="Innovative Software Solutions"
        date="For Modern Businesses"
        scrollToExpand="Scroll to Explore"
        textBlend
      >
        <MediaContent />
      </ScrollExpandMedia>
    </div>
  );
}
