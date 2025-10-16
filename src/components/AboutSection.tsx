import { Button } from '@/components/ui/button';
import aboutProfessional from '@/assets/about-professional.jpg';

export const AboutSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="font-heading text-4xl font-semibold mb-6 text-foreground">
              About CloseCall Empire
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-6 leading-relaxed">
              CloseCall Empire has become a trusted name in premium med-spa services and professional 
              beauty education in Awka, delivering excellence in the beauty and wellness industry.
            </p>
            <p className="font-body text-lg text-muted-foreground mb-6 leading-relaxed">
              Our team of certified professionals combines medical-grade treatments with luxurious 
              spa experiences, ensuring every client receives the highest standard of care. From 
              advanced teeth whitening to skin rejuvenation, we're dedicated to enhancing your 
              natural beauty with confidence.
            </p>
            <p className="font-body text-lg text-muted-foreground mb-8 leading-relaxed">
              At CloseCall Academy, we're committed to training the next generation of beauty 
              professionals with expert-led courses and hands-on experience.
            </p>
            <Button variant="gradient" size="lg">
              Learn More About Us
            </Button>
          </div>
          
          <div className="relative animate-fade-in">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutProfessional}
                alt="CloseCall Empire professional team member"
                className="w-full h-[500px] object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-8 rounded-xl shadow-xl">
              <p className="font-heading text-5xl font-bold">Expert</p>
              <p className="font-body text-sm mt-1">Professional Care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
