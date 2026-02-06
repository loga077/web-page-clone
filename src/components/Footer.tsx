const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-wide mx-auto px-6 md:px-12 lg:px-20 py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl mb-4">Dr. Maya Reynolds, PsyD</h3>
            <p className="text-sm text-muted-foreground mb-2">
              California Licensed Clinical Psychologist
            </p>
            <p className="text-sm text-muted-foreground">
              Anxiety Therapy · Trauma Therapy · EMDR
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Santa Monica, California
            </p>
          </div>

          {/* Contact - Local SEO */}
          <div>
            <p className="label-text mb-4">Santa Monica Psychologist Office</p>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>123th Street 45 W</p>
              <p>Santa Monica, CA 90401</p>
              <p className="pt-2">
                <a href="tel:+13105550123" className="hover:text-primary transition-colors">
                  (310) 555-0123
                </a>
              </p>
              <p>
                <a href="mailto:hello@drmayareynolds.com" className="hover:text-primary transition-colors">
                  hello@drmayareynolds.com
                </a>
              </p>
            </address>
            <div className="mt-4 text-sm text-muted-foreground">
              <p>In-Person Therapy Santa Monica CA</p>
              <p>Telehealth Therapy California</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="label-text mb-4">Therapy Services</p>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#services" className="hover:text-primary transition-colors">Anxiety Therapy Santa Monica</a>
              <a href="#services" className="hover:text-primary transition-colors">Trauma & EMDR Therapy</a>
              <a href="#services" className="hover:text-primary transition-colors">Burnout Therapy for Professionals</a>
              <a href="#about" className="hover:text-primary transition-colors">About Dr. Reynolds</a>
              <a href="#office" className="hover:text-primary transition-colors">Office Location</a>
              <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-primary transition-colors">Book a Consultation</a>
            </nav>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Dr. Maya Reynolds, PsyD · Licensed Psychologist Santa Monica, CA · All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
