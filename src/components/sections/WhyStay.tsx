import SectionHeading from "@/components/ui-custom/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui-custom/Stagger";
import { features } from "@/lib/content/features";
import { featureIcons } from "@/lib/icon-maps";

export default function WhyStay() {
  return (
    <section id="why-stay" className="relative bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Why Stay With Us"
          title="An Inn Built Around The View"
          subtitle="Every detail here is arranged around one idea: that a view like this shouldn't be rare."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = featureIcons[feature.icon];
            return (
              <StaggerItem key={feature.title}>
                <div className="group h-full rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-espresso/10">
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-sand text-2xl text-gold-dark transition-colors duration-500 group-hover:bg-espresso group-hover:text-gold-light">
                    <Icon />
                  </div>
                  <h3 className="font-heading text-xl font-medium text-espresso">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
