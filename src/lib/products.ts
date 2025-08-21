export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  price: string;
  cta_link: string;
  cta_text: string;
  logo: string;
  screenshot_urls: string[];
  faqs: { question: string; answer: string }[];
};

export const products: Product[] = [
  {
    id: "prod-1",
    name: "CodeStream",
    tagline: "Collaborate on Code in Real-Time.",
    description: "An AI-powered collaborative coding platform that helps developer teams write better code, faster. Includes real-time editing, debugging, and version control integration.",
    features: [
      "Real-time pair programming",
      "AI-driven code suggestions",
      "Integrated video & voice chat",
      "Seamless Git integration",
      "Shared terminal and debugger",
    ],
    price: "49",
    cta_link: "#",
    cta_text: "Get Started with CodeStream",
    logo: "/logos/codestream.svg",
    screenshot_urls: [
      "https://placehold.co/1200x800.png",
      "https://placehold.co/1200x800.png",
      "https://placehold.co/1200x800.png",
    ],
    faqs: [
      {
        question: "What languages does CodeStream support?",
        answer: "CodeStream supports all major programming languages, including JavaScript, Python, Java, C++, and more, with syntax highlighting and language-specific AI assistance.",
      },
      {
        question: "How does the AI code suggestion work?",
        answer: "Our AI analyzes your code context to provide relevant suggestions, complete snippets, and identify potential bugs before they happen, learning from your coding style over time.",
      },
      {
        question: "Is there a free trial?",
        answer: "Yes, we offer a 14-day free trial with full access to all features. No credit card required.",
      },
    ],
  },
  {
    id: "prod-2",
    name: "MarketPulse",
    tagline: "Your Automated Marketing Assistant.",
    description: "Leverage AI to automate your marketing campaigns, analyze market trends, and generate engaging content. MarketPulse is your all-in-one solution for digital marketing.",
    features: [
      "AI-generated ad copy and social posts",
      "Automated campaign management",
      "Competitor analysis dashboard",
      "SEO content optimization",
      "Performance analytics and reporting",
    ],
    price: "99",
    cta_link: "#",
    cta_text: "Boost Your Marketing",
    logo: "/logos/marketpulse.svg",
    screenshot_urls: [
      "https://placehold.co/1200x800.png",
      "https://placehold.co/1200x800.png",
      "https://placehold.co/1200x800.png",
    ],
    faqs: [
      {
        question: "Which platforms can I connect?",
        answer: "MarketPulse integrates with Google Ads, Facebook, Instagram, LinkedIn, Twitter, and major email marketing platforms like Mailchimp.",
      },
      {
        question: "How does content generation work?",
        answer: "You provide a topic or a keyword, and our AI generates multiple versions of ad copy, blog post ideas, or social media updates for you to choose from and refine.",
      },
      {
        question: "Can I customize the reports?",
        answer: "Absolutely. Our reporting dashboard is fully customizable, allowing you to track the metrics that matter most to your business.",
      },
    ],
  },
  {
    id: "prod-3",
    name: "SupportSphere",
    tagline: "Intelligent Customer Support, Simplified.",
    description: "A smart customer support platform that uses AI chatbots to resolve common issues, and provides human agents with powerful tools to handle complex queries efficiently.",
    features: [
        "AI-powered chatbot for 24/7 support",
        "Unified inbox for all channels (email, chat, social)",
        "Knowledge base integration",
        "Automated ticket routing",
        "Customer satisfaction analytics",
    ],
    price: "79",
    cta_link: "#",
    cta_text: "Transform Customer Support",
    logo: "/logos/supportsphere.svg",
    screenshot_urls: [
        "https://placehold.co/1200x800.png",
        "https://placehold.co/1200x800.png",
        "https://placehold.co/1200x800.png",
    ],
    faqs: [
        {
            question: "How long does it take to set up the chatbot?",
            answer: "You can train and deploy your AI chatbot in a matter of hours. Simply upload your existing FAQ documents or connect your knowledge base, and our AI will do the rest."
        },
        {
            question: "Can the chatbot hand over to a human agent?",
            answer: "Yes, the chatbot can seamlessly transfer a conversation to a live agent at any point, providing the agent with the full context of the interaction."
        },
        {
            question: "What kind of analytics do you provide?",
            answer: "We offer detailed analytics on ticket volume, resolution times, customer satisfaction scores, and chatbot performance to help you optimize your support operations."
        }
    ]
  },
];
