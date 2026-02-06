import useScrollAnimation from "@/hooks/useScrollAnimation";

const IntroSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section className="section-padding bg-background">
      <div 
        ref={ref}
        className={`container-narrow mx-auto text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="label-text mb-6">Adult Therapy Santa Monica CA</p>
        <h2 className="heading-lg mb-8 text-balance">
          You don't have to keep pushing through alone.
        </h2>
        <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
          Many of the people I work with are high-achieving, thoughtful, and self-aware—but 
          internally feel exhausted, stuck in overthinking, or emotionally on edge. As a 
          psychologist for high-achieving professionals, I understand the unique pressures 
          you face. If that sounds familiar, you're in the right place.
        </p>
      </div>
    </section>
  );
};

export default IntroSection;
