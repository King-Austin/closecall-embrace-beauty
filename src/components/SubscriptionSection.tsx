import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Sparkles, Heart, Crown } from 'lucide-react';

const SubscriptionSection = () => {
  const handleSubscribe = (plan: 'service' | 'product' | 'combo') => {
    const paystackUrls = {
      service: 'https://paystack.com/pay/closecall-glow-service', // Replace with actual Paystack link
      product: 'https://paystack.com/pay/closecall-beauty-box', // Replace with actual Paystack link
      combo: 'https://paystack.com/pay/closecall-glow-combo', // Replace with actual Paystack link
    };
    
    window.open(paystackUrls[plan], '_blank');
  };

  const serviceFeatures = [
    'Weekly Deep Facial Wash',
    'Free Weekly Consultation & Skin Analysis',
    'Exclusive Invites to CloseCall Beauty Events',
    '10% Off All Additional Treatments',
    'Priority Booking for Appointments',
    'Free Skin Health Tracker & Product Tips',
    'Members-only Promotions'
  ];

  const productFeatures = [
    'Monthly Delivery of Exclusive CloseCall Skincare Products',
    'Early Access to New Product Launches',
    'Personalized Product Selection Each Month',
    '10% Discount on Spa Services for Subscribers',
    'Surprise Freebies & Sample Kits',
    'Members-only WhatsApp Community for Beauty Tips'
  ];

  const comboFeatures = [
    'ALL Glow Club Benefits (Weekly Treatments & Services)',
    'ALL Beauty Box Benefits (Monthly Product Delivery)',
    'VIP Priority Booking & Concierge Service',
    '15% Off All Additional Treatments & Products',
    'Exclusive VIP Events & Masterclasses',
    'Complimentary Birthday Spa Package',
    'Personal Beauty Consultant',
    'Free Home Delivery for All Products',
    'Unlimited Skin Analysis & Consultations'
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
              Join the CloseCall Glow Club
            </h2>
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your perfect beauty journey with our exclusive membership plans
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Service Plan Card */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-2 border-primary/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary">Most Popular</span>
              </div>
              <CardTitle className="text-2xl font-heading">Glow Club – Monthly Beauty Experience</CardTitle>
              <CardDescription className="text-base">
                Enjoy personalized spa treatments and exclusive membership perks every week
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-primary">₦12,000</span>
                <span className="text-muted-foreground ml-2">/ month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {serviceFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                variant="gradient"
                size="lg"
                className="w-full mt-6"
                onClick={() => handleSubscribe('service')}
              >
                Subscribe to Glow Club
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Cancel anytime. Enjoy effortless monthly care.
              </p>
            </CardContent>
          </Card>

          {/* Product Plan Card */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-2 border-secondary/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/20 to-transparent rounded-bl-full" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                <span className="text-sm font-semibold text-secondary">Premium Box</span>
              </div>
              <CardTitle className="text-2xl font-heading">CloseCall Beauty Box – Monthly Product Plan</CardTitle>
              <CardDescription className="text-base">
                Get premium skincare products and essentials curated just for your skin needs
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-primary">₦15,000</span>
                <span className="text-muted-foreground ml-2">/ month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {productFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                variant="gradient"
                size="lg"
                className="w-full mt-6"
                onClick={() => handleSubscribe('product')}
              >
                Subscribe to Beauty Box
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Auto-renews monthly. Pause or cancel anytime.
              </p>
            </CardContent>
          </Card>

          {/* Combo VIP Plan Card */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-2 border-primary/40 md:col-span-2 lg:col-span-1 bg-gradient-to-br from-background to-primary/5">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/30 to-secondary/20 rounded-bl-full" />
            <div className="absolute -top-2 -right-2">
              <div className="bg-primary text-primary-foreground px-4 py-2 rounded-bl-lg font-semibold text-sm flex items-center gap-1">
                <Crown className="w-4 h-4" />
                VIP
              </div>
            </div>
            <CardHeader className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary">Best Value</span>
              </div>
              <CardTitle className="text-2xl font-heading">Glow Combo Plan – VIP Experience</CardTitle>
              <CardDescription className="text-base">
                The ultimate beauty experience combining premium services and exclusive products
              </CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-primary">₦25,000</span>
                <span className="text-muted-foreground ml-2">/ month</span>
                <div className="mt-2">
                  <span className="text-sm text-muted-foreground line-through">₦27,000</span>
                  <span className="ml-2 text-sm font-semibold text-primary">Save ₦2,000!</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {comboFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                variant="gradient"
                size="lg"
                className="w-full mt-6 shadow-lg"
                onClick={() => handleSubscribe('combo')}
              >
                <Crown className="w-4 h-4 mr-2" />
                Subscribe to VIP Plan
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Premium membership. Cancel anytime.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionSection;
