import { Button } from "@/components/ui/button";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="contact" className="section-padding bg-primary">
      <div 
        ref={ref}
        className={`container-narrow mx-auto text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="label-text text-primary-foreground/80 mb-4">Take the First Step</p>
        <h2 className="heading-lg text-primary-foreground mb-6">
          Ready to Begin Your Therapy Journey in Santa Monica?
        </h2>
        <p className="body-lg text-primary-foreground/90 mb-8 max-w-xl mx-auto">
          I offer a free 15-minute consultation to discuss your needs and see if we're a good fit 
          for anxiety therapy, trauma therapy, or burnout recovery. There's no pressure—just a 
          conversation to help you decide if therapy is right for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="heroOutline" size="xl" asChild>
            <a href="mailto:hello@drmayareynolds.com">Schedule Your Free Consultation</a>
          </Button>
        </div>
        <p className="mt-8 text-sm text-primary-foreground/70">
          Or call directly: (310) 555-0123 · Santa Monica, CA
        </p>
      </div>
    </section>
  );
};

export default Contact;
