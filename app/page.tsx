import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Boxes,
  CheckCircle2,
  Clock3,
  Layers3,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ProjectSlider } from "@/components/project-slider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getFeaturedProjects } from "@/lib/projects";
import { CustomPartForm } from "@/components/custom-part-form";
import Image from "next/image";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export const dynamic = "force-dynamic";

const advantages = [
  [
    "Engineering & Design",
    "Custom mechanism design, motion analysis and CAD modelling.",
    Boxes,
  ],
  [
    "Manufacturing & Integration",
    "Functional 3D printing, component fabrication and assembly.",
    ShieldCheck,
  ],
  [
    "Testing & Validation",
    "Prototype testing and practical refinement of mechanical systems.",
    Clock3,
  ],
];

const trustPoints = [
  "Transparent project updates",
  "Quality-led fabrication",
  "Practical problem solving",
  "Long-term partnerships",
];

export default async function HomePage() {
  const [industry, printing] = await Promise.all([
    getFeaturedProjects("industry"),
    getFeaturedProjects("printing"),
  ]);
  return (
    <>
      <section className="relative min-h-[min(740px,calc(100svh-4.5rem))] overflow-hidden bg-[#10201e] text-white">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(16,32,30,.85), rgba(16,32,30,.2)), url('./bg-banner.avif')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="grid-noise absolute inset-0 opacity-70" />
        <div className="container relative flex min-h-[min(740px,calc(100svh-4.5rem))] items-end py-14 md:py-20">
          <div className="max-w-4xl">
            <Reveal>
              <p className="eyebrow !text-[#c7f36b]">
                Mechanical Design &amp; Advanced Prototyping
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display mt-6">
                Mechanism Design
                <br />
                <span className="text-[#c7f36b]">&amp; Functional 3D Printing</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#d7e0db]">
                ROBOTSAZ specializes in <strong>custom mechanism design and functional 3D printing</strong>.
                We transform ideas into CAD models, precision mechanical assemblies and working prototypes.
                Our experience in robotics and industrial automation supports practical, manufacturable designs.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects/3d-printing" className="button button-primary">
                Explore Mechanism Projects <ArrowRight size={17} />
              </Link>
              <Link
                href="#custom-part-request"
                className="button border border-white/30 text-white hover:border-white"
              >
                Request a custom part
              </Link>
            </Reveal>
          </div>
          <div className="absolute bottom-7 right-0 hidden text-right md:block">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#c7f36b]">
              Design. Prototype. Validate.
            </p>
            <p className="mt-2 text-sm text-[#c3d0c8]">
              Mechanism design + functional 3D printing
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#e6e9e3] py-18 md:py-28">
        <div className="container">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#cbd2ca] pb-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Additive manufacturing"
                title={
                  <>
                    Custom Mechanism Design &amp;{" "}
                    <em className="not-italic text-[#719a2a]">3D Printing</em>
                  </>
                }
              >
                <p>
                  From mechanical concepts and CAD models to working 3D-printed mechanisms,
                  we design, prototype and refine components for real-world motion and function.
                </p>
              </SectionHeading>
              <Link
                href="/projects/3d-printing"
                className="button button-ghost w-fit"
              >
                View 3D printing work <MoveUpRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8">
            <ProjectSlider projects={printing} />
          </div>
        </div>
      </section>

      <section className="py-18 md:py-28">
        <div className="container">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#d5dad2] pb-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Selected industrial work"
                title={
                  <>
                    Industrial Systems &amp;{" "}
                    <em className="not-italic text-[#719a2a]">Automation</em>
                  </>
                }
              >
                <p>
                  We design and manufacture practical engineering solutions for industrial
                  processes, material handling and wastewater treatment.
                </p>
              </SectionHeading>
              <Link
                href="/projects/industry"
                className="button button-ghost w-fit"
              >
                View all industry projects <MoveUpRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8">
            <ProjectSlider projects={industry} />
          </div>
        </div>
      </section>

      <section className="container py-18 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title={
                <>
                  From Concept to{" "}
                  <em className="not-italic text-[#719a2a]">Implementation</em>
                </>
              }
            >
              <p>
                We define the required motion and function, develop the mechanical design,
                and turn it into a physical prototype for evaluation and refinement.
              </p>
            </SectionHeading>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#d5dad2] bg-[#d5dad2] sm:grid-cols-3">
            {advantages.map(([title, text, Icon], index) => {
              const AdvantageIcon = Icon as typeof Boxes;
              return (
                <Reveal
                  key={title as string}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <div className="h-full bg-white p-6">
                    <AdvantageIcon size={25} className="text-[#719a2a]" />
                    <h3 className="mt-9 text-lg font-extrabold tracking-[-.04em]">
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
        </div>
      </section>

      <section className="bg-[#10201e] py-18 text-white md:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <Reveal>
            <p className="eyebrow !text-[#c7f36b]">Why Choose ROBOTSAZ?</p>
            <h2 className="heading mt-4 max-w-xl">
              Engineering Expertise. Proven Ingenuity.
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-[#b9c8c0]">
              We combine multidisciplinary engineering experience with hands-on
              manufacturing to develop reliable, practical solutions tailored to each application.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-3">
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4"
                >
                  <CheckCircle2 size={20} className="shrink-0 text-[#c7f36b]" />
                  <span className="font-bold">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container py-18 md:py-28">
        <div className="grid overflow-hidden rounded-2xl bg-[#dfe5dc] lg:grid-cols-[.9fr_1.1fr]">
          {/* <Image src={'/robotsaz-factory.webp'} alt="Robotsaz Factory" width={`100`} height={100} className="min-h-[300px] h-full w-full object-cover" /> */}
          <img
            src="/robotsaz-factory.webp"
            alt="Robotsaz workshop"
            className="min-h-[300px] h-full w-full object-cover"
          />
          <Reveal className="p-8 md:p-14">
            <p className="eyebrow">A short history</p>
            <h2 className="heading mt-4">
              Decades of Engineering Innovation
            </h2>
            <p className="mt-6 body-copy">
              Built on nearly three decades of mechatronics and robotics experience,
              ROBOTSAZ brings mechanical engineering, electronics and manufacturing
              together to solve real industrial challenges.
            </p>
            <p className="mt-4 body-copy">
              Our current focus is mechanism design, functional 3D printing and rapid prototyping,
              backed by experience in custom machinery and industrial automation.
            </p>
            <Link href="/about" className="button button-dark mt-7">
              Our story <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="container pb-18 md:pb-28">
        <div className="relative overflow-hidden rounded-2xl bg-[#c7f36b] p-8 md:p-14">
          <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/3 rounded-full border-[28px] border-[#10201e]/10" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow !text-[#506927]">
                Custom Projects
              </p>
              <h2 className="heading mt-4 max-w-2xl">
                Let&apos;s Design Your Next Mechanism.
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-[#263724]">
                Share the motion you need, technical specifications, sketches or CAD files.
                We will work with you to develop a suitable mechanical design and prototype.
              </p>
            </div>
            <Link href="/contact" className="button button-dark w-fit">
              Discuss Your Project <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="container pb-18 md:pb-28">
        <CustomPartForm />
      </section>
    </>
  );
}
