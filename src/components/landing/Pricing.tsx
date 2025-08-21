"use client";

import { Check, MoveRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import Link from "next/link";

function Pricing() {
  return (
    <div id="pricing" className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="flex text-center justify-center items-center gap-4 flex-col">
          <Badge>Pricing</Badge>
          <div className="flex gap-2 flex-col">
            <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl text-center font-regular font-headline">
              Prices that make sense!
            </h2>
            <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-center">
              Managing a small business today is already tough. We want to help you with that.
            </p>
          </div>
          <div className="grid pt-20 text-left grid-cols-1 lg:grid-cols-3 w-full gap-8">
            {products.map((product, index) => (
              <Card key={product.id} className={`w-full rounded-md ${index === 1 ? 'shadow-2xl' : ''}`}>
                <CardHeader>
                  <CardTitle>
                    <span className="flex flex-row gap-4 items-center font-normal">
                      {product.name}
                    </span>
                  </CardTitle>
                  <CardDescription>
                    {product.tagline}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-8 justify-start">
                    <p className="flex flex-row  items-center gap-2 text-xl">
                      <span className="text-4xl">${product.price}</span>
                      <span className="text-sm text-muted-foreground">
                        {" "}
                        / month
                      </span>
                    </p>
                    <div className="flex flex-col gap-4 justify-start">
                      {product.features.slice(0, 3).map((feature) => (
                        <div key={feature} className="flex flex-row gap-4">
                          <Check className="w-4 h-4 mt-1 text-primary" />
                          <div className="flex flex-col">
                            <p>{feature}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button asChild variant={index === 1 ? "default" : "outline"} className="gap-4 w-full">
                      <Link href={`/products/${product.id}`}>
                        {product.cta_text} <MoveRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { Pricing };
