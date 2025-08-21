"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { generateProductTagline } from "@/lib/actions";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Bot, Sparkles, Clipboard, ClipboardCheck } from "lucide-react";
import { PromptInputBox } from "./ui/ai-prompt-box";

const formSchema = z.object({
  productName: z.string().min(2, "Product name must be at least 2 characters."),
  productDescription: z.string().min(10, "Description must be at least 10 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export function TaglineGenerator() {
  const [generatedTagline, setGeneratedTagline] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');


  const handleSend = async (message: string) => {
    setIsLoading(true);
    setGeneratedTagline(null);

    // The prompt box only gives us one message string. We'll use it as the description.
    // We can use a fixed product name or enhance this later.
    const data = {
        productName: "My SaaS Product",
        productDescription: message
    };

    try {
      const result = await generateProductTagline(data);
      if (result && result.tagline) {
        setGeneratedTagline(result.tagline);
      } else {
        throw new Error("Failed to generate tagline.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem generating your tagline. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    if (generatedTagline) {
      navigator.clipboard.writeText(generatedTagline);
      setIsCopied(true);
      toast({
        title: "Copied to clipboard!",
      });
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <>
      <PromptInputBox 
        onSend={handleSend} 
        isLoading={isLoading}
        placeholder="Describe your product and let our AI do the magic..."
      />

      {isLoading && (
        <div className="text-center text-muted-foreground text-sm mt-4">
          Our AI is thinking...
        </div>
      )}
      
      {generatedTagline && !isLoading && (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Generated Tagline</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="p-4 bg-secondary rounded-lg text-center relative">
                    <p className="text-lg font-semibold text-primary">"{generatedTagline}"</p>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleCopy}>
                    {isCopied ? <ClipboardCheck className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
                    </Button>
                </div>
            </CardContent>
        </Card>
      )}
    </>
  );
}
