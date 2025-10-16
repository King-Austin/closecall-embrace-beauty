import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactSection = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4 text-foreground">
            Ready for Your Transformation?
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Let's talk. Book your consultation today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in">
            <Card className="p-6 hover:shadow-lg transition-all border-2 border-accent/20 bg-card">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">Visit Us</h3>
                  <p className="font-body text-muted-foreground">
                    123 Beauty Boulevard<br />
                    Awka, Anambra State, Nigeria
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border-2 border-accent/20 bg-card">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">Call Us</h3>
                  <p className="font-body text-muted-foreground">
                    +234 XXX XXX XXXX<br />
                    +234 XXX XXX XXXX
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border-2 border-accent/20 bg-card">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">Email Us</h3>
                  <p className="font-body text-muted-foreground">
                    info@closecallempire.com<br />
                    academy@closecallempire.com
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border-2 border-accent/20 bg-card">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">Opening Hours</h3>
                  <p className="font-body text-muted-foreground">
                    Mon - Fri: 9:00 AM - 7:00 PM<br />
                    Sat: 10:00 AM - 6:00 PM<br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-8 animate-fade-in border-2 border-accent/20 bg-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="font-body text-sm font-medium text-foreground block mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  required
                  className="border-input bg-background"
                />
              </div>

              <div>
                <label htmlFor="email" className="font-body text-sm font-medium text-foreground block mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="border-input bg-background"
                />
              </div>

              <div>
                <label htmlFor="phone" className="font-body text-sm font-medium text-foreground block mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+234 XXX XXX XXXX"
                  className="border-input bg-background"
                />
              </div>

              <div>
                <label htmlFor="message" className="font-body text-sm font-medium text-foreground block mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  className="border-input bg-background"
                />
              </div>

              <Button type="submit" variant="gradient" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};
