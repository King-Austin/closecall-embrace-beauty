import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Chioma Eze',
    role: 'Med-Spa Client',
    rating: 5,
    review: 'The teeth whitening service was exceptional! My smile has never looked better. The team at CloseCall Empire is professional, caring, and truly expert at what they do.',
  },
  {
    name: 'David Okafor',
    role: 'Academy Graduate',
    rating: 5,
    review: 'CloseCall Academy transformed my career. The training was comprehensive, hands-on, and the instructors are industry experts. I now run my own successful beauty business!',
  },
  {
    name: 'Blessing Nwankwo',
    role: 'Skincare Client',
    rating: 5,
    review: 'After trying their skin treatment services, my complexion has improved dramatically. The luxury spa atmosphere and personalized care make every visit a treat.',
  },
  {
    name: 'Emmanuel Udo',
    role: 'Med-Spa Client',
    rating: 5,
    review: 'Outstanding service from consultation to treatment. The facility is immaculate, and the results speak for themselves. Highly recommend CloseCall Empire!',
  },
];

export const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-accent/10 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4 text-foreground">
            What Our Clients Say
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Real experiences from real people who trust CloseCall Empire
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative h-[300px]">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 border-2 border-primary/20 bg-card ${
                index === currentIndex
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="font-body text-lg text-foreground mb-6 italic leading-relaxed">
                "{testimonial.review}"
              </p>
              
              <div>
                <p className="font-heading font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="font-body text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex ? 'bg-primary w-8' : 'bg-primary/30'
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
