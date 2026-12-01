import { PageHero } from "@/components/site/page-hero";
import { site } from "@/data/site";

export function DoctorsPage() {
  return (
    <div>
      <PageHero
        title="The people who care for you"
        subtitle="Get to know the doctors and team behind the care at Trinity Medical Centre."
      />

      <section className="bg-paper py-20 sm:py-24" aria-label="Meet the team">
        <div className="container-tmc">
          <div className="max-w-3xl">
            <p className="label-caps text-tmc-gold">Our team</p>
            <h2 className="mt-4 text-ink">Care starts with the people who listen.</h2>
            <p className="mt-5 max-w-[60ch] text-muted-foreground">
              We are preparing verified introductions to the doctors and care team. Until then,
              contact the clinic directly to ask about the team and who is available.
            </p>
          </div>

          <div className="mt-12 border-y border-ink/10 py-8">
            <p role="status" className="max-w-[58ch] text-muted-foreground">
              Staff names, roles, and qualifications will be published here once confirmed by the
              clinic. We will not display unverified profiles.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white"
              >
                Call the clinic
              </a>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-sm font-semibold text-ink"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
