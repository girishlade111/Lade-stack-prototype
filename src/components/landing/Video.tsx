import Image from "next/image";
import { PlayCircle } from "lucide-react";

export function Video() {
    return (
        <section className="bg-background py-16 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl group">
                    <Image
                        src="https://placehold.co/1280x720.png"
                        alt="Video placeholder"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint="video placeholder"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="text-white transition-transform duration-300 group-hover:scale-110">
                            <PlayCircle className="h-20 w-20" />
                            <span className="sr-only">Play Video</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
