import { Users, RefreshCw, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "7,000+",
    label: "Satisfied Customers",
  },
  {
    icon: RefreshCw,
    value: "100+",
    label: "Content Updates",
  },
  {
    icon: ShieldCheck,
    value: "99.99%",
    label: "Services Guarantee",
  },
];

const StatsSection = () => {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="glass-card p-8 md:p-12 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="font-display font-black text-4xl md:text-5xl text-gradient mb-2">
                  {stat.value}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
