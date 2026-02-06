import { Button } from "@/components/ui/button";
import drMayaImage from "@/assets/dr-maya-reynolds.png";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-background">
      <div ref={ref} className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="aspect-[4/5] overflow-hidden max-w-md mx-auto lg:max-w-none">
              <img
                src={drMayaImage}
                alt="Dr. Maya Reynolds, PsyD - Licensed Psychologist Santa Monica offering anxiety and trauma therapy"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-sage-light -z-10" />
          </div>

          {/* Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="label-text mb-4">About Me</p>
            <h2 className="heading-lg mb-6">
              Dr. Maya Reynolds, PsyD
            </h2>
            <p className="body-md text-muted-foreground mb-6">
              I'm a <strong>licensed clinical psychologist in Santa Monica, California</strong>, offering 
              therapy for adults who feel overwhelmed by anxiety, stress, or the lingering 
              effects of past experiences. As a California licensed clinical psychologist, 
              I specialize in helping high-achieving professionals find relief.
            </p>
            <p className="body-md text-muted-foreground mb-6">
              I take a warm, collaborative, and grounded approach to therapy. Sessions are 
              structured enough to feel supportive, while still leaving space for reflection 
              and depth. My goal is not just symptom relief, but helping you develop insight, 
              resilience, and a stronger relationship with yourself over time.
            </p>
            <p className="body-md text-muted-foreground mb-8">
              If you're looking for a therapist for anxiety and burnout in Santa Monica who 
              combines practical tools with depth-oriented work—and who understands the 
              realities of living and working in a fast-paced environment—I may be a good fit.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <span className="px-4 py-2 bg-sage-light text-sage-dark text-sm">Anxiety Therapy</span>
              <span className="px-4 py-2 bg-sage-light text-sage-dark text-sm">Trauma & EMDR</span>
              <span className="px-4 py-2 bg-sage-light text-sage-dark text-sm">Burnout Recovery</span>
              <span className="px-4 py-2 bg-sage-light text-sage-dark text-sm">Perfectionism</span>
            </div>

            <Button variant="sage" size="lg" asChild>
              <a href="#contact">Get to Know Me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
