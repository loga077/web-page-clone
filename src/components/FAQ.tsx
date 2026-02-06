import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "What can I expect in my first anxiety therapy session in Santa Monica?",
    answer:
      "Our first session is an opportunity for us to get to know each other and for me to understand what brings you to therapy. I'll ask about your background, current concerns, and what you hope to achieve. It's also a chance for you to see if we feel like a good fit. Sessions are structured enough to feel supportive, while still leaving space for reflection. As a licensed psychologist in Santa Monica, I ensure a safe, confidential environment from day one.",
  },
  {
    question: "What therapy approaches do you use for anxiety and trauma?",
    answer:
      "I integrate evidence-based methods including Cognitive Behavioral Therapy (CBT therapy Santa Monica), EMDR therapy Santa Monica CA (Eye Movement Desensitization and Reprocessing), mindfulness-based therapy California, and body-oriented techniques. This allows me to address both the emotional and physiological aspects of therapy for panic, overthinking, and stress, tailored to your specific needs.",
  },
  {
    question: "How long does trauma therapy typically last?",
    answer:
      "The duration of trauma therapy for adults in California varies based on your individual goals and needs. Some clients benefit from short-term, focused work over a few months, while others prefer longer-term support for complex trauma. We'll regularly check in on your progress and adjust our approach as needed.",
  },
  {
    question: "Do you offer telehealth therapy in California?",
    answer:
      "Yes, I offer both in-person therapy Santa Monica CA from my office and secure telehealth therapy California sessions for clients located anywhere in the state. Many clients appreciate the flexibility of virtual sessions, and they can be just as effective as in-person work for anxiety therapy, trauma therapy, and burnout recovery.",
  },
  {
    question: "What issues does your Santa Monica therapy practice specialize in?",
    answer:
      "I specialize in anxiety and panic therapy for adults, trauma-informed therapy Santa Monica, and burnout therapy for professionals. I frequently support clients dealing with professional burnout, perfectionism, and high internal pressure. As a psychologist for high-achieving professionals, many of my clients are entrepreneurs, creatives, or executives experiencing high-achiever stress therapy needs.",
  },
  {
    question: "How do I know if you're the right therapist for anxiety in Santa Monica for me?",
    answer:
      "I believe therapy works best when you feel respected, understood, and actively involved in the process. I offer a free initial consultation where we can discuss your needs and you can get a sense of my approach as a licensed clinical psychologist Santa Monica. Trust your instincts—it's important that you feel comfortable with your therapist.",
  },
];

const FAQ = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="label-text mb-4">Common Questions</p>
          <h2 className="heading-lg">Frequently Asked Questions About Therapy in Santa Monica</h2>
        </div>

        <div
          ref={accordionRef}
          className={`transition-all duration-700 ${
            accordionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left heading-sm hover:text-primary py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="body-md text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
