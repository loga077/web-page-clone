import { Button } from "@/components/ui/button";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const services = [
  {
    title: "Anxiety & Panic Therapy for Adults",
    description:
      "Break free from constant worry, tension, and the feeling that you're always bracing for something to go wrong. As a therapist for anxiety in Santa Monica, I use evidence-based approaches like CBT therapy and mindfulness-based therapy to help you feel more calm, present, and in control of your thoughts.",
    icon: "✦",
  },
  {
    title: "Trauma-Informed Therapy & EMDR",
    description:
      "Heal from past experiences that continue to affect your relationships, confidence, or sense of safety. My EMDR therapy Santa Monica CA practice offers carefully paced trauma therapy for adults in California, emphasizing safety and stabilization to help you feel more regulated in daily life.",
    icon: "✦",
  },
  {
    title: "Burnout Therapy for Professionals",
    description:
      "Rediscover yourself after years of pushing through stress. My high-achiever stress therapy helps entrepreneurs, creatives, and professionals who feel disconnected. Therapy becomes a space for therapy for overthinking and chronic stress, developing more sustainable ways of living and working.",
    icon: "✦",
  },
];

const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="services" className="section-padding bg-sage-light">
      <div className="container-wide mx-auto">
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="label-text mb-4">How I Can Help</p>
          <h2 className="heading-lg mb-6">Specialized Therapy Services in Santa Monica</h2>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            I integrate evidence-based methods including CBT therapy Santa Monica, EMDR therapy, 
            mindfulness-based therapy California, and body-oriented techniques to address both 
            the emotional and physiological sides of what you're experiencing.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`bg-background p-8 lg:p-10 transition-all duration-700 hover:shadow-lg group ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: cardsVisible ? `${index * 150}ms` : "0ms" }}
            >
              <span className="text-primary text-2xl mb-6 block">{service.icon}</span>
              <h3 className="heading-sm mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="body-md text-muted-foreground mb-6">{service.description}</p>
              <Button variant="link" className="p-0 h-auto text-primary" asChild>
                <a href="#contact">Learn More →</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
