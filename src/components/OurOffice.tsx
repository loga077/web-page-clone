import office1 from "@/assets/office1.jpeg";
import office2 from "@/assets/office2.jpeg";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const OurOffice = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="office" className="section-padding bg-cream-dark">
      <div className="container-wide mx-auto">
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Content */}
          <div 
            className={`transition-all duration-700 ${
              contentVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <p className="label-text mb-4">A Calm Space for Healing</p>
            <h2 className="heading-lg mb-6">Santa Monica Psychologist Office</h2>
            <p className="body-md text-muted-foreground mb-6">
              My therapy office in Santa Monica CA is a quiet, private space designed to feel 
              calm and grounding. With natural light, comfortable seating, and an uncluttered 
              environment, clients often share that the space itself helps them feel more at 
              ease when they arrive.
            </p>
            <p className="body-md text-muted-foreground mb-6">
              Located in the heart of Santa Monica, the office offers a warm, welcoming 
              atmosphere where you can feel safe to explore, reflect, and heal. Whether 
              you're coming for in-person therapy Santa Monica CA or connecting via secure 
              telehealth therapy California, your comfort and privacy are my top priority.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-primary">✦</span>
                <div>
                  <p className="font-body font-normal text-foreground">In-Person Therapy Santa Monica</p>
                  <p className="text-sm text-muted-foreground">123th Street 45 W, Santa Monica, CA 90401</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary">✦</span>
                <div>
                  <p className="font-body font-normal text-foreground">Telehealth Therapy California</p>
                  <p className="text-sm text-muted-foreground">Secure video sessions for clients throughout California</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Image */}
          <div 
            className={`aspect-[4/3] overflow-hidden transition-all duration-700 delay-200 ${
              contentVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <img
              src={office1}
              alt="Santa Monica psychologist office - comfortable therapy space with natural light"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Second Image - Full Width */}
        <div 
          ref={imageRef}
          className={`aspect-[21/9] overflow-hidden transition-all duration-700 ${
            imageVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <img
            src={office2}
            alt="Therapy office in Santa Monica CA - welcoming counseling space for anxiety and trauma therapy"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default OurOffice;
