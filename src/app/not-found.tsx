import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-5xl font-bold text-primary animate-pulse">404</div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Oops! The page you're looking for seems to have vanished. It might have been moved, deleted, or maybe it never existed in the first place.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go back home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/products">
              Explore products
              <Search className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
