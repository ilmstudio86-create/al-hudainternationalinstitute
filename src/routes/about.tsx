import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { SectionDivider } from "@/components/site/SectionDivider";
import { Breadcrumbs, SeoSection, SeoH2, SeoH3, SeoP, SeoList, breadcrumbSchema } from "@/components/site/SeoContent";
import { Target, Eye, Award, Heart, BookOpen, Globe2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Al Huda Islamic Institute | Since 2013" },
      { name: "description", content: "Al Huda has taught Quran online since 2013, with qualified Hafiz, Qari and female scholars serving Muslim families in more than 30 countries." },
      { property: "og:title", content: "About Al Huda International Islamic Institute" },
      { property: "og:description", content: "Al Huda has taught Quran online since 2013, with qualified Hafiz, Qari and female scholars serving Muslim families in more than 30 countries." },
      { property: "og:image", content: "https://alhudaislamicinstitute.com/logo-v2.png" },
      { name: "twitter:image", content: "https://alhudaislamicinstitute.com/logo-v2.png" },
      { property: "og:url", content: "https://alhudaislamicinstitute.com/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://alhudaislamicinstitute.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema([
          { name: "Home", url: "https://alhudaislamicinstitute.com/" },
          { name: "About", url: "https://alhudaislamicinstitute.com/about" },
        ])),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
      <PageHero arabic="عَنَّا" title="About Al Huda International Islamic Institute" subtitle="A trusted name in online Quran and Islamic education - proudly serving the Ummah since 2013." />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 text-center">
        <SectionDivider />
        <h2 className="mt-4 text-3xl font-bold text-primary">Who We Are</h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          Al Huda International Islamic Institute is an online academy founded with a single mission - to make authentic Quranic and Islamic education accessible to every Muslim, anywhere in the world. Our team of qualified male and female teachers - including Hafiz, Qaris, and Masters in Arabic and Islamic Studies - deliver structured, one-on-one live classes through a secure online platform. Whether your child is starting their first lesson or you wish to deepen your understanding of Tafseer, we walk with you on a journey of faith and knowledge.
        </p>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl bg-card p-8 shadow-sm border border-border/60">
            <Target className="h-10 w-10 text-gold mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">To enable every Muslim - child or adult - to read, understand and live by the Holy Quran through accessible, authentic and affordable online education delivered by qualified scholars.</p>
          </div>
          <div className="rounded-xl bg-card p-8 shadow-sm border border-border/60">
            <Eye className="h-10 w-10 text-gold mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">To be the world's most trusted online Quran &amp; Islamic institute, nurturing a global generation of practising Muslims rooted in the Quran and Sunnah.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionDivider />
        <h2 className="mt-4 text-center text-3xl font-bold text-primary">Why Choose Us</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Award, title: "Certified Scholars", desc: "Hafiz al-Quran, Qari, and Masters in Arabic & Islamic Studies." },
            { icon: Heart, title: "One-on-One Care", desc: "Personalized attention with structured progress reports." },
            { icon: BookOpen, title: "Authentic Curriculum", desc: "Following classical methodology with modern delivery." },
            { icon: Globe2, title: "30+ Countries", desc: "Trusted by families in USA, UK, Canada, Australia, GCC and more." },
            { icon: Target, title: "Flexible Schedule", desc: "Choose your class times - we cover every time zone." },
            { icon: Eye, title: "Male & Female Teachers", desc: "Comfortable, halal learning environment for every student." },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border/70 bg-card p-6 hover:shadow-elegant transition-shadow">
              <f.icon className="h-8 w-8 text-gold mb-4" />
              <h3 className="font-semibold text-primary text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 pattern-bg" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 text-center">
          <p className="font-arabic text-4xl text-gold mb-4">وَقُل رَّبِّ زِدْنِي عِلْمًا</p>
          <p className="italic text-primary-foreground/85 mb-8">"And say: My Lord, increase me in knowledge." (Quran 20:114)</p>
          <Link to="/teachers" className="inline-flex items-center rounded-md bg-gradient-gold px-7 py-3.5 font-semibold text-primary shadow-gold">Meet Our Teachers</Link>
        </div>
      </section>

      <SeoSection>
        <div>
          <SeoH2>Our Approach to Online Quran Education</SeoH2>
          <SeoP>
            Every student at Al Huda studies one-on-one with a dedicated teacher through live video classes. Lessons follow a
            structured syllabus that starts with the Noorani Qaida, moves through Nazra recitation with Tajweed, and continues
            to Hifz, Tafseer and Arabic language studies. Parents receive regular progress reports so they always know how
            their child is advancing.
          </SeoP>
        </div>
        <div>
          <SeoH3>Quran Education for Muslim Families Worldwide</SeoH3>
          <SeoP>
            From the USA, UK, Canada and Australia to the Gulf and beyond, our flexible scheduling covers every time zone.
            Explore our <Link to="/courses" className="text-gold hover:underline font-medium">online Quran courses</Link>,
            meet our <Link to="/teachers" className="text-gold hover:underline font-medium">certified male and female teachers</Link>,
            review our <Link to="/pricing" className="text-gold hover:underline font-medium">affordable monthly plans</Link>, or
            read practical guides on our <Link to="/blog" className="text-gold hover:underline font-medium">Islamic education blog</Link>.
          </SeoP>
          <SeoList items={["Free 3-day trial classes", "Hafiz, Qari & Ijazah certified faculty", "Dedicated female teachers for sisters", "Classes in English, Urdu & Arabic"]} />
        </div>
      </SeoSection>
    </Layout>
  );
}
