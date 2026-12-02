import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund Policy - Al Huda International Islamic Institute" },
      { name: "description", content: "Refund and cancellation policy for online Quran and Islamic classes at Al Huda International Islamic Institute." },
      { property: "og:title", content: "Refund Policy - Al Huda International Islamic Institute" },
      { property: "og:description", content: "Refund and cancellation policy for online Quran and Islamic classes at Al Huda International Islamic Institute." },
      { property: "og:url", content: "https://alhudaislamicinstitute.com/refund-policy" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://alhudaislamicinstitute.com/logo-v2.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: "https://alhudaislamicinstitute.com/logo-v2.png" },
    ],
    links: [{ rel: "canonical", href: "https://alhudaislamicinstitute.com/refund-policy" }],
  }),
  component: RefundPolicy,
});

function RefundPolicy() {
  return (
    <Layout>
      <PageHero title="Refund Policy" subtitle="Our policy on refunds, cancellations and billing." arabic="سِيَاسَةُ الِاسْتِرْدَاد" />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="space-y-8">
          <div className="rounded-xl border border-border/70 bg-card p-6">
            <h2 className="font-display text-xl font-bold text-primary mb-3">1. Non-Refundable Fees</h2>
            <p className="text-muted-foreground leading-relaxed">
              As we provide digital educational services, all tuition fees are generally non-refundable once classes have been scheduled or delivered.
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-6">
            <h2 className="font-display text-xl font-bold text-primary mb-3">2. Duplicate Payments & Billing Errors</h2>
            <p className="text-muted-foreground leading-relaxed">
              In the case of a duplicate payment or a billing error, the student or parent should contact us within 7 days. Eligible refund requests will be reviewed and processed accordingly.
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-6">
            <h2 className="font-display text-xl font-bold text-primary mb-3">3. Class Cancellation Policy</h2>
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              <p>Students are required to provide at least three months' advance notice if they wish to discontinue their classes.</p>
              <p>If a student wishes to discontinue classes without providing the required three-month notice, they must pay the fees for the full three-month notice period.</p>
              <p>Students may either:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Continue attending classes during the three-month notice period and pay the applicable fees.</li>
                <li>Pay the full three-month notice period fees and discontinue classes immediately.</li>
              </ul>
              <p>This policy applies to all students, regardless of the reason for discontinuation.</p>
              <p>We appreciate your understanding and cooperation.</p>
            </div>
          </div>

          <div className="rounded-xl border border-border/70 bg-card p-6">
            <h2 className="font-display text-xl font-bold text-primary mb-3">4. How to Request a Refund</h2>
            <p className="text-muted-foreground leading-relaxed">
              To request a refund for an eligible duplicate payment or billing error, please contact us via WhatsApp or email with your payment details and a description of the issue. We aim to respond within 3-5 business days.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-primary p-8 text-center text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 pattern-bg" />
          <div className="relative">
            <h3 className="font-display text-2xl font-bold text-gold mb-2">Have a billing question?</h3>
            <p className="text-primary-foreground/85 mb-5">Reach out and we'll help resolve it quickly.</p>
            <Link to="/contact" className="inline-flex items-center rounded-md bg-gradient-gold px-6 py-3 font-semibold text-primary shadow-gold hover:scale-[1.02] transition-transform">Contact Us</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
