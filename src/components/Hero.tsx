import { Button } from "@/components/ui/button";
import drMayaImage from "@/assets/dr-maya-reynolds.png";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="min-h-screen bg-primary flex items-center pt-20">
      <div 
        ref={ref}
        className="container-wide mx-auto px-6 md:px-12 lg:px-20 py-16 lg:py-0"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div 
            className={`text-primary-foreground order-2 lg:order-1 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <p className="label-text text-primary-foreground/80 mb-6">
              Licensed Clinical Psychologist · Santa Monica, CA
            </p>
            <h1 className="heading-xl mb-6 text-balance">
              Anxiety & Trauma Therapy in Santa Monica, CA
            </h1>
            <p className="body-lg text-primary-foreground/90 mb-8 max-w-xl">
              I'm a therapist for anxiety and burnout in Santa Monica, helping high-achieving adults 
              overcome panic, overthinking, and chronic stress. Through trauma-informed therapy and 
              EMDR, find calm and build lasting resilience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="heroOutline" size="lg" asChild>
                <a href="#contact">Schedule Your Free Consultation</a>
              </Button>
              <Button variant="ghost" size="lg" className="text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="#about">Learn More About Me</a>
              </Button>
            </div>
          </div>

          {/* Image - Made smaller */}
          <div 
            className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="relative max-w-sm mx-auto lg:max-w-md">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src={drMayaImage}
                  alt="Dr. Maya Reynolds - Licensed Clinical Psychologist offering anxiety therapy and trauma therapy in Santa Monica, CA"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary-foreground/20 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
