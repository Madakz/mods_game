import { Code, Shield, Headphones, FileText } from "lucide-react";

const team = [
  {
    name: "Raymond Junior",
    role: "Lead Developer",
    icon: Code,
  },
  {
    name: "Alexa Steve",
    role: "Content Manager",
    icon: FileText,
  },
  {
    name: "Eric Oliver",
    role: "Security Specialist",
    icon: Shield,
  },
  {
    name: "Lisa Simon",
    role: "Customer Support Lead",
    icon: Headphones,
  },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-20 md:py-32 relative bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card border border-accent/30 text-accent text-sm font-medium mb-4">
            Our Team
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Meet The <span className="text-gradient">Crew</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The dedicated team behind Theo Mod Hub, working 24/7 to bring you the best gaming experience.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="glass-card p-6 text-center group hover:border-primary/50 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                <member.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Info */}
              <h3 className="font-display font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-sm text-primary">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
