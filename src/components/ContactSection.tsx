import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto px-4">
        {/* CTA Banner */}
        <div className="glass-card p-8 md:p-12 rounded-2xl text-center mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
          <div className="relative z-10">
            <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              Get Everything <span className="text-gradient">Now!</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ready to unlock all Call of Duty content? Contact us now and start dominating.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="https://theocodgaming.taplink.ws/" target="_blank" rel="noopener noreferrer">
                Reach Out To Us
                <MessageCircle className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground mb-1">Phone</p>
              <p className="text-muted-foreground text-sm">+1 754-703-8376</p>
            </div>
          </div>

          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground mb-1">WhatsApp</p>
              <a href="http://wa.me/14632817183" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                +1 463-281-7183
              </a>
            </div>
          </div>

          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground mb-1">Email</p>
              <a href="mailto:illestgabby0@gmail.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                illestgabby0@gmail.com
              </a>
            </div>
          </div>

          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground mb-1">Hours</p>
              <p className="text-muted-foreground text-sm">Mon-Sun: 12 AM - 11 PM</p>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="mt-6 glass-card p-6 flex items-center justify-center gap-4">
          <MapPin className="w-5 h-5 text-primary" />
          <p className="text-muted-foreground">Knoxville, TN, United States</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
