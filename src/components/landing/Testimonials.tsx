import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "CEO, Tech Innovators",
    avatar: "AJ",
    image: "https://placehold.co/100x100.png",
    text: "CodeStream has revolutionized how our team collaborates. The AI suggestions are a game-changer, and we're shipping features faster than ever before.",
    product: "CodeStream",
  },
  {
    name: "Samantha Lee",
    role: "Marketing Director, Growth Co.",
    avatar: "SL",
    image: "https://placehold.co/100x100.png",
    text: "MarketPulse took our marketing efforts to the next level. The automated campaigns and insightful analytics have given us a significant competitive edge.",
    product: "MarketPulse",
  },
  {
    name: "Michael Chen",
    role: "Head of Support, Helping Hands",
    avatar: "MC",
    image: "https://placehold.co/100x100.png",
    text: "With SupportSphere, our customer satisfaction scores have skyrocketed. The AI chatbot handles most queries, freeing up our agents to focus on complex issues.",
    product: "SupportSphere",
  },
];

export function Testimonials() {
  return (
    <section id="clients" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Loved by Teams Worldwide</h2>
          <p className="mt-4 text-lg text-muted-foreground">Don't just take our word for it. Here's what our customers have to say.</p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col justify-between">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </CardContent>
              <div className="p-6 pt-0 flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person" />
                  <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
