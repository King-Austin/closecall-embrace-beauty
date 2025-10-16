import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-4">CloseCall Empire</h3>
            <p className="font-body text-sm leading-relaxed">
              Your trusted partner in beauty, wellness, and professional training. 
              Enhancing confidence through expert care since 2019.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#academy" className="hover:text-primary transition-colors">Academy</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Teeth Whitening</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Skin Treatment</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Body Sculpting</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Beauty Fillers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facial Therapy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>123 Beauty Boulevard</li>
              <li>Awka, Anambra State</li>
              <li>Nigeria</li>
              <li className="pt-2">
                <a href="tel:+234" className="hover:text-primary transition-colors">
                  +234 XXX XXX XXXX
                </a>
              </li>
              <li>
                <a href="mailto:info@closecallempire.com" className="hover:text-primary transition-colors">
                  info@closecallempire.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-foreground/10 pt-8">
          <div className="flex justify-center gap-4 mb-4">
            <a
              href="#"
              className="bg-primary/10 hover:bg-primary p-2 rounded-full transition-all hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="bg-primary/10 hover:bg-primary p-2 rounded-full transition-all hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="bg-primary/10 hover:bg-primary p-2 rounded-full transition-all hover:scale-110"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="bg-primary/10 hover:bg-primary p-2 rounded-full transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          
          <p className="font-body text-sm text-center">
            © 2025 CloseCall Empire. All rights reserved. Made with 💙 in Awka
          </p>
        </div>
      </div>
    </footer>
  );
};
