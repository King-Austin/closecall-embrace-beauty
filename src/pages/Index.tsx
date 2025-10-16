import { Navbar } from '@/components/Navbar';
import { HeroSlider } from '@/components/HeroSlider';
import { AboutSection } from '@/components/AboutSection';
import { ServicesGrid } from '@/components/ServicesGrid';
import { AcademySection } from '@/components/AcademySection';
import SubscriptionSection from '@/components/SubscriptionSection';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        <section id="home">
          <HeroSlider />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="services">
          <ServicesGrid />
        </section>

        <section id="academy">
          <AcademySection />
        </section>

        <section id="subscriptions">
          <SubscriptionSection />
        </section>

        <section id="testimonials">
          <TestimonialsCarousel />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
