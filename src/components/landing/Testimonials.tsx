"use client";
import React from 'react';
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "CodeStream has revolutionized how our team collaborates. The AI suggestions are a game-changer, and we're shipping features faster than ever before.",
    image: "https://placehold.co/100x100.png",
    name: "Alex Johnson",
    role: "CEO, Tech Innovators",
  },
  {
    text: "MarketPulse took our marketing efforts to the next level. The automated campaigns and insightful analytics have given us a significant competitive edge.",
    image: "https://placehold.co/100x100.png",
    name: "Samantha Lee",
    role: "Marketing Director, Growth Co.",
  },
  {
    text: "With SupportSphere, our customer satisfaction scores have skyrocketed. The AI chatbot handles most queries, freeing up our agents to focus on complex issues.",
    image: "https://placehold.co/100x100.png",
    name: "Michael Chen",
    role: "Head of Support, Helping Hands",
  },
  {
    text: "This ERP's seamless integration enhanced our business operations and efficiency. Highly recommend for its intuitive interface.",
    image: "https://placehold.co/100x100.png",
    name: "Omar Raza",
    role: "CEO",
  },
  {
    text: "Its robust features and quick support have transformed our workflow, making us significantly more efficient.",
    image: "https://placehold.co/100x100.png",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    text: "The smooth implementation exceeded expectations. It streamlined processes, improving overall business performance.",
    image: "https://placehold.co/100x100.png",
    name: "Aliza Khan",
    role: "Business Analyst",
  },
  {
    text: "Our business functions improved with a user-friendly design and positive customer feedback.",
    image: "https://placehold.co/100x100.png",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: "They delivered a solution that exceeded expectations, understanding our needs and enhancing our operations.",
    image: "https://placehold.co/100x100.png",
    name: "Sana Sheikh",
    role: "Sales Manager",
  },
  {
    text: "Using this ERP, our online presence and conversions significantly improved, boosting business performance.",
    image: "https://placehold.co/100x100.png",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
];
const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);
const mobileColumn = testimonials.slice(0, 5);

export function Testimonials() {
  return (
    <section id="clients" className="bg-background py-24 sm:py-32 relative">
      <div className="container z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-xl mx-auto text-center"
        >
          <div className="flex justify-center">
            <div className="border py-1 px-4 rounded-lg text-sm">Testimonials</div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold tracking-tighter mt-5">
            What our users say
          </h2>
          <p className="mt-5 text-muted-foreground">
            See what our customers have to say about us.
          </p>
        </motion.div>
        <div className="relative mt-16 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <div className="hidden md:flex justify-center gap-6">
            <TestimonialsColumn testimonials={firstColumn} duration={15} />
            <TestimonialsColumn
              testimonials={secondColumn}
              className="hidden lg:block"
              duration={19}
            />
            <TestimonialsColumn
              testimonials={thirdColumn}
              className="hidden xl:block"
              duration={17}
            />
          </div>
           <div className="md:hidden flex justify-center">
              <TestimonialsColumn testimonials={mobileColumn} duration={25} />
           </div>
        </div>
      </div>
    </section>
  );
};
