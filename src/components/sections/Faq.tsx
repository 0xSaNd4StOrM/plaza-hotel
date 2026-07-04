import SectionHeading from "@/components/ui-custom/SectionHeading";
import Reveal from "@/components/ui-custom/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/content/faq";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="relative bg-muted/60 py-28 md:py-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Frequently Asked"
          title="Good To Know Before You Book"
        />

        <Reveal delay={0.1} className="mt-14">
          <Accordion
            defaultValue={["0"]}
            className="divide-y divide-border rounded-[2rem] border border-border bg-card px-6 sm:px-10"
          >
            {faq.map((item, i) => (
              <AccordionItem key={item.question} value={String(i)}>
                <AccordionTrigger className="py-6 font-heading text-lg font-medium text-espresso sm:text-xl">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-10 text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
