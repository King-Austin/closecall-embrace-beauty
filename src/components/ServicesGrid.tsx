import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Sparkles, 
  Footprints, 
  Hand, 
  Flower2, 
  Droplet, 
  Wind, 
  Bath, 
  Flame, 
  Gem, 
  Leaf, 
  Heart, 
  Brush, 
  Scissors, 
  Smile, 
  Shield, 
  Scan, 
  Wand2, 
  Camera 
} from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'Deep Cleansing Facials',
    description: 'Purify and refresh your skin with our deep pore cleansing treatment.',
  },
  {
    icon: Footprints,
    title: 'Pedicure',
    description: 'Pamper your feet with professional nail care and relaxation.',
  },
  {
    icon: Hand,
    title: 'Deep Tissue Massage',
    description: 'Release muscle tension and restore mobility with targeted pressure.',
  },
  {
    icon: Flower2,
    title: 'Swedish Massage',
    description: 'Relax your entire body with gentle, flowing massage strokes.',
  },
  {
    icon: Leaf,
    title: 'Organic Facials',
    description: 'Nourish your skin naturally with plant-based ingredients.',
  },
  {
    icon: Sparkles,
    title: 'Glow Facials',
    description: 'Achieve luminous, radiant skin that glows from within.',
  },
  {
    icon: Droplet,
    title: 'Hydro Facials',
    description: 'Deep hydration and exfoliation for refreshed, youthful skin.',
  },
  {
    icon: Wind,
    title: 'Aromatherapy Facials',
    description: 'Rejuvenate your senses with therapeutic essential oils.',
  },
  {
    icon: Bath,
    title: 'Moroccan Hammam',
    description: 'Experience traditional cleansing rituals for total body renewal.',
  },
  {
    icon: Flame,
    title: 'Hot Stone Massage',
    description: 'Melt away stress with heated stones and soothing touch.',
  },
  {
    icon: Gem,
    title: 'Manicure',
    description: 'Perfect your nails with expert grooming and polishing.',
  },
  {
    icon: Heart,
    title: 'Reflexology',
    description: 'Balance your body through therapeutic pressure point massage.',
  },
  {
    icon: Hand,
    title: 'Arm Treatment',
    description: 'Smooth and rejuvenate your arms with specialized care.',
  },
  {
    icon: Droplet,
    title: 'Body Wash',
    description: 'Cleanse and refresh your entire body with premium products.',
  },
  {
    icon: Brush,
    title: 'Body Scrubbing',
    description: 'Exfoliate and soften skin for a silky-smooth texture.',
  },
  {
    icon: Smile,
    title: 'Teeth Whitening',
    description: 'Brighten your smile with professional-grade whitening.',
  },
  {
    icon: Shield,
    title: 'Teeth Scaling & Polishing',
    description: 'Maintain optimal oral health with deep cleaning treatments.',
  },
  {
    icon: Sparkles,
    title: 'Dermatologist Facials',
    description: 'Medical-grade skin treatments for lasting results.',
  },
  {
    icon: Scissors,
    title: 'Skin Tag / Mole Removal',
    description: 'Safe, professional removal of unwanted skin irregularities.',
  },
  {
    icon: Scan,
    title: 'Microdermabrasion',
    description: 'Resurface your skin for a smoother, more even complexion.',
  },
  {
    icon: Wand2,
    title: 'Brazilian Waxing',
    description: 'Smooth, long-lasting hair removal with expert technique.',
  },
  {
    icon: Camera,
    title: 'Spin Image / Content Creation',
    description: 'Capture your beauty journey with professional photography.',
  },
];

export const ServicesGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4 text-foreground">
            Our Med-Spa Services
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            At CloseCall Empire, we provide premium beauty and wellness treatments designed to refresh your body, rejuvenate your skin, and renew your confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 animate-fade-in border border-accent/20 bg-card group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="gradient" size="lg" className="text-lg px-12 py-6 h-auto">
            Book Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};
