import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";
import type { MediaItemType } from "@/components/ui/interactive-bento-gallery";

const mediaItems: MediaItemType[] = [
  {
    id: 1,
    type: "image",
    title: "Lost in the Woods",
    desc: "A winding path through a mystical forest.",
    url: "https://images.unsplash.com/photo-1635244621620-ccadff2eb29d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Z2FsbGVyeSUyMGltYWdlfGVufDB8fHx8MTc1NTgxMjgzNHww&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 2,
    type: "image",
    title: "Abstract Nexus",
    desc: "A digital representation of complex connections.",
    url: "https://images.unsplash.com/photo-1651986392260-22e641e2fa92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Mountain Peak",
    desc: "Overlooking a vast, cloud-filled valley.",
    url: "https://images.unsplash.com/photo-1666718885155-be10a011641a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2 ",
  },
  {
    id: 4,
    type: "image",
    title: "City at Night",
    desc: "A vibrant cityscape with glowing lights.",
    url: "https://images.unsplash.com/photo-1709035350039-800825f4f2db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 5,
    type: "image",
    title: "Architectural Detail",
    desc: "A close-up of modern building design.",
    url: "https://images.unsplash.com/photo-1685122185154-a9a0119c7d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 6,
    type: "image",
    title: "Serene Lake",
    desc: "A calm lake reflecting the morning sky.",
    url: "https://images.unsplash.com/photo-1709035350039-800825f4f2db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2 ",
  },
  {
    id: 7,
    type: "image",
    title: "Tech Hub",
    desc: "A bustling modern office environment.",
    url: "https://images.unsplash.com/photo-1688290917952-b19284a50d52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxnYWxsZXJ5JTIwaW1hZ2V8ZW58MHx8fHwxNzU1ODEyODM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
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
