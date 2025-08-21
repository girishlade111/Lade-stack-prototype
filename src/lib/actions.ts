"use server";

import { generateProductTagline as genkitGenerate, type GenerateProductTaglineInput } from "@/ai/flows/generate-product-tagline";

export async function generateProductTagline(input: GenerateProductTaglineInput) {
    try {
        const result = await genkitGenerate(input);
        return result;
    } catch (error) {
        console.error("Error generating tagline:", error);
        throw new Error("Failed to communicate with AI service.");
    }
}
