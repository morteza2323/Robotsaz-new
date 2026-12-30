import type { Metadata } from "next";
import { Award, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getSiteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Our Engineering & Robotics Company",
  description: "Founded in 2006, ROBOTSAZ has experience in robotics and industrial engineering and now focuses on mechanism design, precision CAD modelling and functional 3D printing.",
  alternates: { canonical: "/about" },
};

const strengths = [
  [
    "Application-Focused Design",
    "We consider operating conditions, materials, performance and the people using the equipment.",
    Award,
  ],
  [
    "Technical Collaboration",
    "We communicate project requirements, progress and design decisions clearly.",
    Sparkles,
  ],
  [
    "Reliability & Serviceability",
    "We prioritize dependable materials, sound engineering and serviceable designs.",
    ShieldCheck,
  ],
];

export default function AboutPage() {
  const { companyAddress, mapEmbedUrl } = getSiteConfig();
  return (
    <>
      <section className="container py-16 md:py-24">
        <Reveal>
          <p className="eyebrow">About Robotsaz</p>
          <h1 className="display mt-5 max-w-5xl">
            An Engineering Partner{" "}
            <span className="text-[#719a2a]">from Concept to Completion</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#61706b]">
            Founded in 2006, ROBOTSAZ brings decades of robotics and industrial
            engineering experience to <strong>mechanism design, precision CAD modelling and functional 3D printing</strong>.
          </p>
        </Reveal>
      </section>
      <section className="bg-[#10201e] py-16 text-white md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <Reveal>
            <img
              src="/plant.avif"
              alt="Welding work in a workshop"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow !text-[#c7f36b]">Our history</p>
            <h2 className="heading mt-4">
              Our Engineering Journey
            </h2>
            <div className="mt-6 max-w-xl space-y-4 leading-7 text-[#bdcac3]">
              <p>
                ROBOTSAZ was established to develop practical solutions to complex
                industrial engineering challenges.
              </p>
              <p>
                As our capabilities evolved, we added digital design and additive
                manufacturing to connect rapid prototyping with industrial fabrication.
              </p>
              <p>
                Today, our primary focus is designing functional mechanisms and translating
                them into physical prototypes through additive manufacturing. Our earlier
                industrial and robotics projects underpin that mechanical engineering expertise.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="container py-16 md:py-24">
        <SectionHeading
          eyebrow="Our principles"
          title="Our Engineering Principles"
        />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {strengths.map(([title, text, Icon], index) => {
            const StrengthIcon = Icon as typeof Award;
            return (
              <Reveal key={title as string} delay={index * 0.1}>
                <div className="card h-full p-6">
                  <StrengthIcon className="text-[#719a2a]" />
                  <h3 className="mt-10 text-xl font-extrabold tracking-[-.04em]">
                    {title as string}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#61706b]">
                    {text as string}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="container pb-16 md:pb-24">
        <div className="overflow-hidden rounded-2xl border border-[#d5dad2] bg-white">
          <div className="grid md:grid-cols-[.9fr_1.1fr]">
            <div className="p-8 md:p-12">
              <p className="eyebrow">Find us</p>
              <h2 className="heading mt-4">Visit Our Workshop</h2>
              <p className="mt-5 body-copy">
                Contact us to arrange a visit, discuss technical requirements
                or review a project at our workshop.
              </p>
              <div className="mt-8 flex gap-3 text-sm">
                <MapPin className="shrink-0 text-[#719a2a]" size={19} />
                <span>
                  <strong>Robotsaz Workshop</strong>
                  <br />
                  {companyAddress}
                </span>
              </div>
            </div>
            <div className="min-h-[320px] bg-[#dfe5dc]">
              <iframe
                title="Robotsaz location"
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                src={mapEmbedUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
