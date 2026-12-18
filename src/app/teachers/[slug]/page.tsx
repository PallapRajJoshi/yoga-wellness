import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, Clock, Languages, MapPin, Sparkles } from "lucide-react";
import { dayLabel, schedule, sortSchedule } from "@/data/schedule";
import { firstName, getTeacher, teachers } from "@/data/teachers";
import { retreats } from "@/data/retreats";
import { upcomingWorkshops } from "@/data/workshops";
import { postsByAuthor } from "@/data/posts";
import { wellnessServices } from "@/data/wellness";
import { formatDateRange } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, personSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ClassCard } from "@/components/classes/ClassCard";
import { PostCard } from "@/components/journal/PostCard";
import { RetreatCard } from "@/components/retreats/RetreatCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import { TeacherCarousel } from "@/components/teachers/TeacherCarousel";
import { WorkshopCard } from "@/components/workshops/WorkshopCard";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return teachers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const t = getTeacher(slug);
  if (!t) return {};
  const shortName = t.name.replace(/\s*\(.*\)$/, "");
  return pageMetadata({
    title: `${shortName}, ${t.styles[0]} Teacher | Wellness with Jayanti`.slice(0, 60),
    description: t.bio.length <= 155 ? t.bio : `${t.bio.slice(0, 152).replace(/\s+\S*$/, "")}…`,
    path: `/teachers/${t.slug}`,
    image: t.image.src,
  });
}

export default async function TeacherPage({ params }: Params) {
  const { slug } = await params;
  const t = getTeacher(slug);
  if (!t) notFound();

  const name = firstName(t);
  const classes = sortSchedule(schedule.filter((s) => s.teacherSlug === t.slug));
  const leads = retreats.filter((r) => r.teacherSlugs.includes(t.slug));
  const workshops = upcomingWorkshops().filter((w) => w.teacherSlug === t.slug);
  const services = wellnessServices.filter((s) => s.practitionerSlug === t.slug);
  const posts = postsByAuthor(t.slug).slice(0, 3);
  const others = teachers.filter((o) => o.slug !== t.slug);
  const crumbs = [
    { name: "Teachers", path: "/teachers" },
    { name: t.name, path: `/teachers/${t.slug}` },
  ];

  return (
    <>
      <JsonLd data={[personSchema(t), breadcrumbSchema(crumbs)]} />
      <section aria-labelledby="page-title" className="grain bg-sand pb-16 pt-32 md:pb-24 md:pt-40">
        <Container>
          <Breadcrumbs crumbs={crumbs} className="mb-8" />
          <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-image)] bg-sage-100">
              <Parallax offset={30} className="absolute -inset-y-10 inset-x-0">
                <Image
                  src={t.image.src}
                  alt={t.image.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 480px, 92vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{t.role}</p>
              <h1 id="page-title" className="mt-3 text-[3rem] leading-[1.02] md:text-7xl">
                {t.name}
              </h1>
              <ul className="mt-6 grid gap-2 text-base text-charcoal/85 sm:grid-cols-2">
                {t.yearsTeaching ? (
                  <li className="flex items-center gap-2">
                    <Clock aria-hidden className="size-4 text-sage-deep" /> {t.yearsTeaching} years
                    teaching
                  </li>
                ) : null}
                <li className="flex items-center gap-2">
                  <Languages aria-hidden className="size-4 text-sage-deep" />{" "}
                  {t.languages.join(", ")}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin aria-hidden className="size-4 text-sage-deep" /> {t.basedIn}
                </li>
                {t.training.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Award aria-hidden className="size-4 shrink-0 text-sage-deep" /> {c}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Styles">
                {t.styles.map((s) => (
                  <li key={s}>
                    <Badge tone="white" className="px-4 py-1.5 text-base">
                      {s}
                    </Badge>
                  </li>
                ))}
              </ul>
              <p className="measure mt-6">{t.bio}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {t.offersPrivate && (
                  <Button href="/private-sessions">Book a private session with {name}</Button>
                )}
                <a
                  href={t.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-base font-medium text-sage-deep hover:bg-sage-100"
                >
                  <InstagramIcon className="size-5" /> Instagram
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="white" labelledBy="approach-heading">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="approach-heading" className="text-4xl md:text-5xl">
              My approach
            </h2>
            <div className="measure mt-6 space-y-5 text-lg text-charcoal/90">
              {t.approach.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <div className="flex flex-col gap-8">
            <Reveal delay={0.1}>
              <blockquote className="border-l-2 border-leaf pl-6 font-display text-3xl italic leading-snug md:text-4xl">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
            </Reveal>
            {t.favouritePractice && (
              <Reveal delay={0.2} className="rounded-[var(--radius-card)] bg-sage-100 p-7">
                <p className="eyebrow flex items-center gap-2">
                  <Sparkles aria-hidden className="size-4" /> Favourite practice
                </p>
                <h3 className="mt-3 text-3xl">{t.favouritePractice.title}</h3>
                <p className="mt-2 text-base text-charcoal/85">{t.favouritePractice.text}</p>
              </Reveal>
            )}
          </div>
        </div>
      </Section>

      <Section tone="sand-50" labelledBy="week-heading">
        <SectionHeading
          id="week-heading"
          eyebrow="This week"
          title={`Classes with ${name} this week`}
        />
        {classes.length === 0 ? (
          <p className="measure">
            {name} does not teach group classes this week.{" "}
            {services.length > 0 && (
              <>
                Book a{" "}
                <Link
                  className="text-sage-deep underline underline-offset-4"
                  href={`/wellness/${services[0].slug}`}
                >
                  {services[0].title.toLowerCase()}
                </Link>{" "}
                instead.
              </>
            )}
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {classes.map((item) => (
              <li key={item.id}>
                <p className="eyebrow mb-2">{dayLabel(item.day)}</p>
                <ClassCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </Section>

      {(leads.length > 0 || workshops.length > 0 || services.length > 0) && (
        <Section labelledBy="leads-heading">
          <SectionHeading
            id="leads-heading"
            eyebrow={`With ${name}`}
            title="Retreats, workshops and sessions"
          />
          <Stagger as="ul" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {leads.map((r) => (
              <StaggerItem as="li" key={r.slug}>
                <RetreatCard retreat={r} />
              </StaggerItem>
            ))}
            {workshops.map((w) => (
              <StaggerItem as="li" key={w.slug}>
                <WorkshopCard workshop={w} />
              </StaggerItem>
            ))}
            {services.map((s) => (
              <StaggerItem as="li" key={s.slug}>
                <Link
                  href={`/wellness/${s.slug}`}
                  className="group block h-full rounded-[var(--radius-card)] bg-white p-7 transition-transform duration-500 hover:-translate-y-1"
                >
                  <p className="eyebrow">Wellness · {s.duration}</p>
                  <h3 className="mt-3 text-3xl group-hover:text-sage-deep">{s.title}</h3>
                  <p className="mt-2 text-base text-charcoal/85">{s.summary}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          {leads.length > 0 && (
            <p className="mt-6 text-sm text-charcoal/75">
              Retreat dates:{" "}
              {leads
                .map((r) => `${r.title} (${formatDateRange(r.startDate, r.endDate)})`)
                .join("; ")}
              .
            </p>
          )}
        </Section>
      )}

      {posts.length > 0 && (
        <Section tone="white" labelledBy="posts-heading">
          <SectionHeading
            id="posts-heading"
            eyebrow="From the journal"
            title={`Written by ${name}`}
          />
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section aria-labelledby="book-heading" className="bg-sage-100 py-16 md:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="book-heading" className="text-4xl md:text-6xl">
              Practise with {name}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-charcoal/85">
              Join a class this week, or ask about a private session shaped around you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href={t.offersPrivate ? "/private-sessions" : "/classes#schedule"}>
                {t.offersPrivate ? `Book a private session with ${name}` : "See the schedule"}
              </Button>
              <Button
                href={whatsappLink(`Namaste! I would love to practise with ${name}.`)}
                variant="whatsapp"
              >
                Message on WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="sand-50" labelledBy="others-heading" className="overflow-hidden">
        <SectionHeading
          id="others-heading"
          eyebrow="Our teachers"
          title="Other teachers"
          className="mb-0"
        />
        <TeacherCarousel teachers={others} label="Other teachers" />
      </Section>
    </>
  );
}
