"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Compass,
  Factory,
  Flag,
  Gauge,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wind,
} from "lucide-react";

import { iconFromKey } from "@/lib/icons";
import { PLACEHOLDER_IMAGES } from "@/lib/placeholderImages";
import AnimatedHeading from "./AnimatedHeading";
import PageHero from "./PageHero";
import TiltCard from "./TiltCard";

const str = (v: string | null | undefined, fallback: string): string =>
  v && v.trim() ? v : fallback;

type Block = { children?: Array<{ text?: string | null }> | null };
const blockText = (block: Block): string =>
  (block.children ?? []).map((c) => c.text ?? "").join("");

export type AboutPageData = {
  hero?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        intro?: string | null;
        imageUrl?: string | null;
        imageAlt?: string | null;
        videoUrl?: string | null;
      }
    | null;
  heroVideos?: Array<{ url?: string | null; duration?: number | null }> | null;
  purpose?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        missionLabel?: string | null;
        mission?: string | null;
        visionLabel?: string | null;
        vision?: string | null;
      }
    | null;
  sustainabilityStatement?: { heading?: string | null; body?: string | null } | null;
  values?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        intro?: string | null;
        items?: Array<{ title?: string | null; body?: string | null; icon?: string | null }> | null;
      }
    | null;
  brandIdentity?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        body?: Block[] | null;
        imageUrl?: string | null;
        imageAlt?: string | null;
        caption?: string | null;
      }
    | null;
  differentiators?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        intro?: string | null;
        items?:
          | Array<{
              title?: string | null;
              body?: string | null;
              icon?: string | null;
              imageUrl?: string | null;
              imageAlt?: string | null;
            }>
          | null;
      }
    | null;
  timeline?:
    | {
        eyebrow?: string | null;
        heading?: string | null;
        intro?: string | null;
        entries?: Array<{ year?: string | null; title?: string | null; body?: string | null }> | null;
        closingHeading?: string | null;
        closingBody?: string | null;
      }
    | null;
} | null;

const DEFAULT_HERO_VIDEOS = [
  { src: "/videos/about-hero-2.mp4", duration: 5000 },
  { src: "/videos/about-hero.mp4", duration: 5000 },
];

const VALUES = [
  {
    title: "Integrity",
    body: "We act on principle, not expedience every batch, every audit, every conversation.",
    icon: ShieldCheck,
  },
  {
    title: "Excellence",
    body: "International Standards are our floor, not our ceiling. We engineer above the bar.",
    icon: Award,
  },
  {
    title: "Patriotism",
    body: "Building India's green infrastructure is our charge and our privilege.",
    icon: Flag,
  },
  {
    title: "Empowerment",
    body: "Communities and partners grow with us never around us.",
    icon: Sparkles,
  },
  {
    title: "Humility",
    body: "We listen before we lead. The work is bigger than any one voice.",
    icon: HeartHandshake,
  },
  {
    title: "Unity",
    body: "One team, one direction across every plant and every shift.",
    icon: Users,
  },
];

const DEFAULT_BRAND_PARAGRAPHS = [
  "Madhav KRG Environmental Solution Limited is the principal brand under which every recycling, refining and manufacturing operation sits. This website is the place we are building that identity as a state-of-the-art recycler trusted by industry, regulators and the communities we operate in.",
  "When a partner buys recycled zinc from any plant in our group, the same standards, the same audit trail and the same promise sit behind the badge.",
];

const DIFFERENTIATORS = [
  {
    title: "Recycle2X process",
    body: "Hazardous waste is converted into commercial-grade zinc through a single closed loop. Nothing leaves as landfill.",
    icon: Factory,
  },
  {
    title: "APCD air protection",
    body: "Air Pollution Control Devices capture particulates, keeping emissions well within International Standards.",
    icon: Wind,
  },
  {
    title: "Zero contamination output",
    body: "Magnetic separation, shredding and precise grading deliver alloy purity that rivals virgin material.",
    icon: Leaf,
  },
  {
    title: "International Standards compliance",
    body: "Every tonne is tested, certified and fully traceable to applicable international specifications.",
    icon: Gauge,
  },
];

const TIMELINE = [
  {
    year: "1985",
    title: "A founding idea",
    body: "Madhav KRG Environmental Solution Limited is founded on a single belief that industrial waste is a resource the country can't afford to throw away.",
  },
  {
    year: "2009",
    title: "Zinc recovery launched",
    body: "We launch waste-to-zinc recovery, closing a loop that the industry had long resigned to landfill.",
  },
  {
    year: "2018",
    title: "Recycle2X formalised",
    body: "Our zinc recovery process is formalised as Recycle2X, the standard we hold every plant to.",
  },
  {
    year: "2024",
    title: "Renewable transition",
    body: "42% of plant energy now drawn from renewables. The target for 2030 is 75%.",
  },
];

export default function AboutPageContent({ data }: { data?: AboutPageData }) {
  const hero = data?.hero;
  const purpose = data?.purpose;
  const sustainabilityStatement = data?.sustainabilityStatement;
  const values = data?.values;
  const brandIdentity = data?.brandIdentity;
  const differentiators = data?.differentiators;
  const timeline = data?.timeline;

  // Hero background: the page's clip playlist from Sanity, else the single
  // hero video, else the built-in clips.
  const sanityHeroVideos = (data?.heroVideos ?? [])
    .filter((v) => v?.url)
    .map((v) => ({
      src: v.url as string,
      duration: (v.duration && v.duration > 0 ? v.duration : 5) * 1000,
    }));
  const heroVideos = sanityHeroVideos.length
    ? sanityHeroVideos
    : hero?.videoUrl
      ? undefined
      : DEFAULT_HERO_VIDEOS;

  const valuesItems = values?.items?.length
    ? values.items.map((v) => ({
        title: v.title ?? "",
        body: v.body ?? "",
        Icon: iconFromKey(v.icon, ShieldCheck),
      }))
    : VALUES.map((v) => ({ title: v.title, body: v.body, Icon: v.icon }));

  const brandParagraphs = brandIdentity?.body?.length
    ? brandIdentity.body.map(blockText).filter(Boolean)
    : DEFAULT_BRAND_PARAGRAPHS;

  const differentiatorItems = differentiators?.items?.length
    ? differentiators.items.map((d, i) => ({
        title: d.title ?? "",
        body: d.body ?? "",
        Icon: iconFromKey(d.icon, Factory),
        image:
          d.imageUrl ||
          PLACEHOLDER_IMAGES.aboutDifferentiators[i % PLACEHOLDER_IMAGES.aboutDifferentiators.length],
        imageAlt: d.imageAlt ?? "",
      }))
    : DIFFERENTIATORS.map((d, i) => ({
        title: d.title,
        body: d.body,
        Icon: d.icon,
        image: PLACEHOLDER_IMAGES.aboutDifferentiators[i % PLACEHOLDER_IMAGES.aboutDifferentiators.length],
        imageAlt: "",
      }));

  const timelineEntries = timeline?.entries?.length
    ? timeline.entries.map((t) => ({ year: t.year ?? "", title: t.title ?? "", body: t.body ?? "" }))
    : TIMELINE;

  return (
    <main className="bg-mint">
      <PageHero
        eyebrow={str(hero?.eyebrow, "About us")}
        heading={str(hero?.heading, "The recycler India can build its future on.")}
        intro={str(
          hero?.intro,
          "Madhav KRG Environmental Solution Limited has spent decades closing the loop turning hazardous industrial waste into zinc that meets International Standards. We are building our identity as a state-of-the-art recycler so that industry, communities and the planet can grow together.",
        )}
        imageUrl={hero?.imageUrl || PLACEHOLDER_IMAGES.aboutHero}
        imageAlt={str(hero?.imageAlt, "MKESL plant operations")}
        videoUrl={hero?.videoUrl ?? undefined}
        videos={heroVideos}
      />

      {/* Company Brief (brand identity) */}
      <section id="company-brief" className="bg-mint py-24 sm:py-25">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl lg:col-span-5"
            >
              <Image
                src={brandIdentity?.imageUrl || PLACEHOLDER_IMAGES.aboutBrand}
                alt={str(brandIdentity?.imageAlt, "Madhav KRG Environmental Solution Limited identity")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/40 via-transparent to-transparent" />
            </motion.div>

            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.2em] text-accent">
                {str(brandIdentity?.eyebrow, "Brand identity")}
              </span>
              <AnimatedHeading className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
                {str(brandIdentity?.heading, "One purpose.\nEvery plant. A greener output.")}
              </AnimatedHeading>
              {brandParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`text-base leading-relaxed text-body sm:text-lg ${i === 0 ? "mt-6" : "mt-4"}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="bg-white py-24 sm:py-25">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs uppercase tracking-[0.2em] text-accent">
              {str(purpose?.eyebrow, "Purpose")}
            </span>
            <AnimatedHeading className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {str(purpose?.heading, "A purpose built around the planet.")}
            </AnimatedHeading>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-forest/10 sm:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-mint p-8 sm:p-10"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
                <Target className="h-4 w-4" />
                {str(purpose?.missionLabel, "Mission")}
              </div>
              <p className="mt-5 font-serif text-2xl leading-snug text-ink">
                {str(
                  purpose?.mission,
                  "To provide efficient and responsible recycling solutions that empower communities and businesses to minimize their environmental footprint.",
                )}
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-mint p-8 sm:p-10"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal">
                <Compass className="h-4 w-4" />
                {str(purpose?.visionLabel, "Vision")}
              </div>
              <p className="mt-5 font-serif text-2xl leading-snug text-ink">
                {str(purpose?.vision, "Accelerating India's growth by enabling Green Infrastructure.")}
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="scroll-mt-24 bg-white pb-24 sm:pb-25">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-accent">
              {str(values?.eyebrow, "Values")}
            </span>
            <AnimatedHeading className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {str(values?.heading, "Six values. One way of working.")}
            </AnimatedHeading>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {str(
                values?.intro,
                "Integrity · Excellence · Patriotism · Empowerment · Humility · Unity, the principles that pre-date every plant, every audit, and every hire.",
              )}
            </p>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {valuesItems.map((v, i) => {
              const Icon = v.Icon;
              return (
                <motion.li
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="h-full rounded-2xl border border-forest/15 bg-mint p-7 transition-colors hover:border-forest/40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-ink">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {v.body}
                    </p>
                  </TiltCard>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-mint py-24 sm:py-25">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-black">
              {str(differentiators?.eyebrow, "Differentiators")}
            </span>
            <AnimatedHeading className="mt-3 text-balance font-serif text-3xl leading-tight text-black sm:text-4xl lg:text-5xl">
              {str(differentiators?.heading, "What sets MKESL apart on the shop floor.")}
            </AnimatedHeading>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {differentiatorItems.map((d, i) => (
              <motion.li
                key={d.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
                  <div className="relative aspect-[5/3] w-full overflow-hidden">
                    <Image
                      src={d.image}
                      alt={d.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-2xl leading-snug text-ink">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-body">
                      {d.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-mint pb-24 sm:pb-25">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs uppercase tracking-[0.2em] text-accent">
              {str(timeline?.eyebrow, "Our story")}
            </span>
            <AnimatedHeading className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {str(timeline?.heading, "Four decades of closing the loop.")}
            </AnimatedHeading>
          </div>

          <ol className="relative mt-14">
            {/* Central / left vertical line */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-4 top-0 w-0.5 bg-forest/20 sm:left-6 lg:left-1/2 lg:-translate-x-1/2"
            />

            {timelineEntries.map((t, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={`${t.year}-${i}`}
                  initial={{ opacity: 0, x: isLeft ? -16 : 16, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pb-14 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-x-16"
                >
                  {/* Dot on the line */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-2 inline-flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-forest ring-4 ring-mint sm:left-6 lg:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>

                  {/* Content left-padded on mobile; alternates on lg+ */}
                  <div
                    className={`pl-12 sm:pl-16 lg:pl-0 ${
                      isLeft
                        ? "lg:col-start-1 lg:pr-12 lg:text-right"
                        : "lg:col-start-2 lg:pl-12 lg:text-left"
                    }`}
                  >
                    <p className="font-serif text-3xl text-accent">{t.year}</p>
                    <h3
                      className={`mt-2 font-serif text-2xl leading-snug text-ink ${
                        isLeft ? "lg:text-right" : ""
                      }`}
                    >
                      {t.title}
                    </h3>
                    {/* Justified; on left-hand entries the last line ends at the timeline */}
                    <p
                      className={`mt-3 text-justify text-base leading-relaxed text-body ${
                        isLeft ? "lg:ml-auto lg:[text-align-last:right]" : ""
                      } lg:max-w-md`}
                    >
                      {t.body}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          <div className="mx-auto mt-20 max-w-3xl text-left">
            <AnimatedHeading className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {str(timeline?.closingHeading, "The next chapter, already underway.")}
            </AnimatedHeading>
            <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
              {str(
                timeline?.closingBody,
                "Four decades of recycling zinc waste have built more than infrastructure, they've built a way of operating. The same discipline now points toward more capacity, more recovery and more markets, without compromising the standards that got us here.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability statement */}
      <section className="bg-white py-24 sm:py-25">
        <div className="mx-auto max-w-4xl px-6 sm:px-10 lg:px-16">
          <AnimatedHeading className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
            {str(sustainabilityStatement?.heading, "Driving Sustainable Change")}
          </AnimatedHeading>
          <p className="mt-6 text-justify text-base leading-relaxed text-body sm:text-lg">
            {str(
              sustainabilityStatement?.body,
              "MKESL contributes to environmental sustainability through its core operations, focused on recycling APCD dust and metal waste. By actively engaging in the recycling process, MKESL helps reduce waste and minimise the extraction of raw new materials. The company manufactures and trades zinc cathodes and zinc ingots, essential components across various industries, while adhering to strict environmental regulations in its manufacturing processes.",
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
