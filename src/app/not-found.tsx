import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";
import type { MediaItemType } from "@/components/ui/interactive-bento-gallery";

const mediaItems: MediaItemType[] = [
  {
    id: 1,
    type: "image",
    title: "Lost in the Woods",
    desc: "A winding path through a mystical forest.",
    url: "https://placehold.co/800x1200.png",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 2,
    type: "image",
    title: "Abstract Nexus",
    desc: "A digital representation of complex connections.",
    url: "https://placehold.co/1200x800.png",
    span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Mountain Peak",
    desc: "Overlooking a vast, cloud-filled valley.",
    url: "https://placehold.co/800x1200.png",
    span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2 ",
  },
  {
    id: 4,
    type: "image",
    title: "City at Night",
    desc: "A vibrant cityscape with glowing lights.",
    url: "https://placehold.co/1200x800.png",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 5,
    type: "image",
    title: "Architectural Detail",
    desc: "A close-up of modern building design.",
    url: "https://placehold.co/800x1200.png",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 6,
    type: "image",
    title: "Serene Lake",
    desc: "A calm lake reflecting the morning sky.",
    url: "https://placehold.co/1200x800.png",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 7,
    type: "image",
    title: "Tech Hub",
    desc: "A bustling modern office environment.",
    url: "https://placehold.co/800x1200.png",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2 ",
  },
];


export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
        <InteractiveBentoGallery
            mediaItems={mediaItems}
            title="404 - Page Not Found"
            description="It seems you've taken a wrong turn. While you're here, enjoy our gallery or head back home."
        />
    </div>
  )
}
