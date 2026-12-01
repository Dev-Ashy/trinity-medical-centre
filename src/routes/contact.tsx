import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { site } from "@/data/site";
import { tmcPhotos } from "@/data/images";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location | Trinity Medical Centre" },
      {
        name: "description",
        content:
          "Contact Trinity Medical Centre by phone or WhatsApp, or find us at Plot 407, General Hospital Road, Kuje, Abuja.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div>
      <PageHero
        title="Contact & Location"
        subtitle="Get in touch with our team."
        image={tmcPhotos.entrance}
        imageAlt="Trinity Medical Centre exterior"
      />
      <div className="container-tmc py-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-2xl font-bold text-navy">Reach Us</h2>
          <div className="mt-6 space-y-4">
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 rounded-xl border border-border p-4 hover:bg-muted"
            >
              <Phone className="size-5 text-royal" /> <span>Call {site.phone}</span>
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border p-4 hover:bg-muted"
            >
              <MessageCircle className="size-5 text-royal" />{" "}
              <span>WhatsApp {site.whatsappDisplay}</span>
            </a>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border p-4 hover:bg-muted"
            >
              <MapPin className="size-5 text-royal" />
              <span>
                {site.address} <span className="text-royal underline">Open map</span>
              </span>
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Please call the clinic to confirm current opening hours before visiting.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-muted p-6">
          <h3 className="font-semibold text-navy">Talk to the clinic</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Call or WhatsApp us for directions, opening hours, service availability, or appointment
            questions.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="size-4" aria-hidden="true" /> Call the clinic
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-sm font-semibold text-navy"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
      <section className="container-tmc pb-16" aria-label="Map showing Trinity Medical Centre">
        <iframe
          title="Map showing Trinity Medical Centre in Kuje, Abuja"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
          className="h-80 w-full rounded-2xl border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
