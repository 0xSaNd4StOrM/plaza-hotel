import SectionHeading from "@/components/ui-custom/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui-custom/Stagger";
import { amenities } from "@/lib/content/amenities";
import { amenityIcons } from "@/lib/icon-maps";

export default function Amenities() {
  return (
    <section id="amenities" className="relative overflow-hidden bg-espresso py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          light
          eyebrow="Amenities"
          title="Everything You'd Hope For, As Standard"
          subtitle="No upsells, no fine print. Every room includes the same considered set of comforts."
        />

        <StaggerGroup className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {amenities.map((amenity) => {
            const Icon = amenityIcons[amenity.icon];
            return (
              <StaggerItem key={amenity.label} className="flex flex-col items-center text-center">
                <div className="group grid h-16 w-16 place-items-center rounded-full border border-gold/25 text-3xl text-gold-light transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:-translate-y-1">
                  <Icon />
                </div>
                <span className="mt-4 text-sm font-medium text-sand-light/90">
                  {amenity.label}
                </span>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
