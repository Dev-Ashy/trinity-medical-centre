import { useState } from "react";
import { PageHero } from "@/components/site/page-hero";
import { services, site } from "@/data/site";
import { stock } from "@/data/images";

export function BookAppointmentPage() {
  const [whatsAppHref, setWhatsAppHref] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const message = [
      "Hello Trinity Medical Centre, I would like to request an appointment.",
      `Name: ${String(formData.get("name") ?? "").trim()}`,
      `Phone: ${String(formData.get("phone") ?? "").trim()}`,
      `Preferred service: ${String(formData.get("service") ?? "").trim()}`,
    ].join("\n");
    setWhatsAppHref(`${site.whatsappUrl}?text=${encodeURIComponent(message)}`);
  };

  return (
    <div>
      <PageHero
        title="Book an Appointment"
        subtitle="Send a request. We will contact you to confirm availability."
        image={stock.receptionDesk}
        imageAlt="Reception and waiting area at Trinity Medical Centre"
      />
      <div className="container-tmc py-16 max-w-2xl">
        {!whatsAppHref ? (
          <>
            <p className="mb-6 text-sm text-muted-foreground">
              Complete the form to prepare a request in WhatsApp. It is sent only after you press
              Send there, and your appointment is confirmed only when the clinic replies. You can
              also call {site.phone}.
            </p>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <div>
                <label htmlFor="booking-name" className="block text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  required
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className="block text-sm font-medium">
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  autoComplete="tel"
                  required
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2"
                />
              </div>
              <div>
                <label htmlFor="booking-service" className="block text-sm font-medium">
                  Preferred Service
                </label>
                <select
                  id="booking-service"
                  name="service"
                  required
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2"
                >
                  <option value="">Select...</option>
                  {services
                    .filter((service) => !service.provisional)
                    .map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                </select>
              </div>
              <button
                type="submit"
                className="rounded-full bg-tmc-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-tmc-red/90"
              >
                Continue to WhatsApp
              </button>
              <p className="text-xs text-muted-foreground">
                Your name, phone number, and selected service will be included in the WhatsApp
                draft. Please do not include sensitive medical details.
              </p>
            </form>
          </>
        ) : (
          <div className="rounded-2xl border border-border bg-white p-8 text-center">
            <h2 className="text-xl font-semibold text-navy">Your request is ready</h2>
            <p className="mt-2 text-muted-foreground">
              WhatsApp will open with your message. It has not been sent yet: press Send in
              WhatsApp, then wait for the clinic to confirm your appointment.
            </p>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-tmc-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-tmc-red/90"
            >
              Open WhatsApp
            </a>
            <p className="mt-5 text-sm">
              Prefer to call?{" "}
              <a href={site.phoneHref} className="text-royal underline">
                {site.phone}
              </a>
            </p>
            <button
              type="button"
              onClick={() => setWhatsAppHref(null)}
              className="mt-4 text-sm text-muted-foreground underline"
            >
              Edit request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
