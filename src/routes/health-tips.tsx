import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { site } from "@/data/site";
import { stock } from "@/data/images";

export const Route = createFileRoute("/health-tips")({
  head: () => ({
    meta: [
      { title: "Health Tips & Articles | Trinity Medical Centre" },
      {
        name: "description",
        content: "Evidence-based health tips and articles from Trinity Medical Centre.",
      },
    ],
  }),
  component: HealthTips,
});

function HealthTips() {
  return (
    <div>
      <PageHero
        title="Health Tips & Articles"
        subtitle="Practical advice for everyday wellbeing."
        image={stock.compassionateCare}
        imageAlt="Health tips"
      />
      <div className="container-tmc py-20">
        <div className="max-w-2xl rounded-2xl border border-border bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold text-navy">
            Clinician-reviewed articles are in preparation
          </h2>
          <p className="mt-3 text-muted-foreground">
            We will publish health information here after it has been reviewed by the clinic&apos;s
            clinical team. For personal health questions, please contact a clinician.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white"
            >
              Call the clinic
            </a>
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-semibold text-navy"
            >
              Browse services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
