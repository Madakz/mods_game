import { Crosshair, Palette, CreditCard, Award } from "lucide-react";

const items = [
  {
    icon: Crosshair,
    title: "Operator Skins",
    description: "Fresh operator skins coming to Call of Duty. Grab the latest looks for your favorite characters.",
    image: "https://r.mobirisesite.com/1830483/assets/images/codb-838x471.jpg?v=1UXZqZ",
  },
  {
    icon: Palette,
    title: "Weapon Camos",
    description: "A new batch of weapon camos is now available. Customize your arsenal like never before.",
    image: "https://r.mobirisesite.com/1830483/assets/images/cc-838x464.jpg?v=1UXZqZ",
  },
  {
    icon: CreditCard,
    title: "Calling Cards",
    description: "Enhance your profile with new calling cards. Show off your achievements with style.",
    image: "https://r.mobirisesite.com/1830483/assets/images/c-cards-838x471.jpg?v=1UXZqZ",
  },
  {
    icon: Award,
    title: "Emblems",
    description: "Expand your collection with a wide array of new emblems. Personalize your gamer identity.",
    image: "https://r.mobirisesite.com/1830483/assets/images/ebls-784x428.png?v=1UXZqZ",
  },
];

const ItemsSection = () => {
  return (
    <section id="items" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card border border-primary/30 text-primary text-sm font-medium mb-4">
            In-Game Items
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Premium <span className="text-gradient">Content</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access the most exclusive Call of Duty content available anywhere.
          </p>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="group glass-card overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-4 left-4 p-3 rounded-xl bg-primary/20 backdrop-blur-sm border border-primary/30">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling Banner */}
        <div className="mt-16 overflow-hidden">
          <div className="flex animate-[shimmer_20s_linear_infinite]" style={{ width: "200%" }}>
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8 text-muted-foreground/50 whitespace-nowrap">
                {["All Operators", "All Weapons", "All Camos", "Exclusive Contents", "Instant Access", "Premium Items"].map((text, j) => (
                  <span key={j} className="font-display text-lg md:text-xl flex items-center gap-4">
                    {text} <span className="text-primary">+</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemsSection;
