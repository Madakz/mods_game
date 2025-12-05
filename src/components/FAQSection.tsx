import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What content is available?",
    answer: "Gain access to all operator skins, weapons blueprints, camos, emblems, calling cards, and more. Our library includes over 1,800 calling cards and 1,400 emblems.",
  },
  {
    question: "Is premium services included?",
    answer: "Yes, our services provide access to all standard and premium contents. With higher tier plans, you also get access to exclusive and early-release content.",
  },
  {
    question: "Who is behind Theo Mod Hub?",
    answer: "Theo Mod Hub is run by a dedicated team of gaming enthusiasts and developers who are committed to providing exceptional services to the COD community.",
  },
  {
    question: "How often is new content added?",
    answer: "We continuously update with new content to keep your collection fresh. New items are typically added within 24-48 hours of their official release.",
  },
  {
    question: "Payment methods we accept?",
    answer: "We accept Chime, Cryptos, Gift cards (Digital/Physical), and Zelle for your convenience. All transactions are secure and private.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Got <span className="text-gradient">Questions?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/50"
              >
                <AccordionTrigger className="font-display font-semibold text-foreground hover:text-primary transition-colors text-left py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
