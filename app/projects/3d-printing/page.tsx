import type { Metadata } from "next";
import { ProjectDirectory } from "@/components/project-directory";
import { Reveal } from "@/components/reveal";
import { getProjects } from "@/lib/projects";
import { CustomPartForm } from "@/components/custom-part-form";

export const metadata: Metadata = {
  title: "Mechanism Design & Functional 3D Printing Projects",
  description: "Explore custom mechanism design, mechanical motion systems, functional 3D-printed assemblies, CAD modelling and rapid prototyping by ROBOTSAZ.",
  alternates: { canonical: "/projects/3d-printing" },
};
export const dynamic = "force-dynamic";

export default async function PrintingProjectsPage() {
  const projects = await getProjects("printing");
  return <><section className="container pb-8 pt-16 md:pb-12 md:pt-24"><Reveal><p className="eyebrow">3D printing projects</p><h1 className="display mt-5 max-w-5xl">Mechanism Design &amp; <span className="text-[#719a2a]">Functional 3D Printing</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-[#61706b]">We develop custom mechanical mechanisms from CAD design to working 3D-printed prototypes, including cams, gears, motion conversion systems and mechanical assemblies.</p><a href="#custom-part-request" className="button button-primary mt-7">Request a custom part</a></Reveal></section><ProjectDirectory projects={projects} kindLabel="3D printing projects" /><section className="container py-18 md:py-28"><CustomPartForm /></section></>;
}
