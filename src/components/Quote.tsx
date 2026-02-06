import useScrollAnimation from "@/hooks/useScrollAnimation";

const Quote = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.4 });

  return (
    <section className="section-padding bg-terracotta">
      <div 
        ref={ref}
        className={`container-narrow mx-auto text-center transition-all duration-700 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <blockquote>
          <p className="heading-lg text-primary-foreground mb-6 italic">
            "Therapy works best when clients feel respected, understood, and actively involved in the process."
          </p>
          <footer className="label-text text-primary-foreground/80">
            — Dr. Maya Reynolds, Licensed Clinical Psychologist Santa Monica
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default Quote;
