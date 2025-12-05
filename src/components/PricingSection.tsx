import { Button } from "@/components/ui/button";
import { Check, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Day Access",
    price: "$14.99",
    period: "1 day",
    description: "Get essential access to a wide range of Call of Duty contents for a day.",
    features: ["Basic Operator Skins", "Standard Camos", "Limited Emblems", "Email Support"],
    popular: false,
  },
  {
    name: "Week Access",
    price: "$29.99",
    period: "7 days",
    description: "Access all standard Call of Duty contents which will be for just a week.",
    features: ["All Operator Skins", "All Weapon Camos", "All Calling Cards", "All Emblems", "Priority Support"],
    popular: false,
  },
  {
    name: "Month Access",
    price: "$49.99",
    period: "30 days",
    description: "Get full access to everything in Call of Duty for a month.",
    features: ["Everything in Week", "Premium Blueprints", "Early Access Content", "24/7 Support"],
    popular: true,
  },
  {
    name: "Lifetime",
    price: "$99.99",
    period: "forever",
    description: "Access it all for a lifetime plus all unreleased items and premium content.",
    features: ["Everything Included", "Future Updates Free", "Exclusive Content", "VIP Support", "Beta Access"],
    popular: false,
    highlighted: true,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
            Choose Your Plan
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Simple <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pick the plan that fits your gaming needs. All plans include instant access.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative glass-card p-6 flex flex-col transition-all duration-300 hover:scale-105 ${
                plan.highlighted
                  ? "border-accent gradient-border"
                  : plan.popular
                  ? "border-primary"
                  : "hover:border-primary/50"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3" /> POPULAR
                </div>
              )}

              {/* Highlighted Badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3" /> BEST VALUE
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6 pt-2">
                <h3 className="font-display font-bold text-lg text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display font-black text-4xl text-gradient">{plan.price}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">for {plan.period}</p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm text-center mb-6 flex-grow">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                variant={plan.highlighted ? "hero" : plan.popular ? "default" : "outline"}
                className="w-full"
                asChild
              >
                <a href="http://wa.me/14632817183" target="_blank" rel="noopener noreferrer">
                  Purchase
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
