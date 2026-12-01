import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { stock } from "@/data/images";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Trinity Medical Centre" },
      {
        name: "description",
        content:
          "Answers to common questions about visiting Trinity Medical Centre, appointments, and services.",
      },
    ],
  }),
  component: FAQ,
});

function FAQ() {
  const faqs = [
    {
      q: "How do I book an appointment?",
      a: "Use the Book an Appointment page to prepare a request in WhatsApp. Your request is sent only after you press Send in WhatsApp, and your appointment is confirmed only when the clinic replies.",
    },
    {
      q: "Where is Trinity Medical Centre located?",
      a: "We are at Plot 407, General Hospital Road, Kuje, Abuja. Open the Contact page for a map.",
    },
    {
      q: "What are your operating hours?",
      a: "Please call the clinic to confirm current opening hours before visiting.",
    },
    {
      q: "Do you offer emergency care?",
      a: "Accident & Emergency triage is provisional pending clinic confirmation.",
    },
    { q: "Is my data private?", a: "Yes. See our Privacy Policy for details." },
  ];
  return (
    <div>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Quick answers to help you."
        image={stock.recordsLaptop}
        imageAlt="FAQ"
      />
      <div className="container-tmc py-16">
        <div className="divide-y divide-border rounded-2xl border border-border bg-white">
          {faqs.map((f, i) => (
            <details key={i} className="group p-6">
              <summary className="cursor-pointer list-none font-semibold text-navy">{f.q}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
