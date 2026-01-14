
import { Metadata } from "next";
import Hero from "@/components/Sections/Hero";
import Services from "@/components/Sections/Services";
import ProcessTimeline from "@/components/Sections/ProcessTimeline";
import CodeVisualization from "@/components/Sections/CodeVisualization";
import ThreeCharacter from "@/components/Sections/ThreeCharacter";
import FeaturedProjects from "@/components/Sections/FeaturedProjects";
import Testimonials from "@/components/Sections/Testimonials";
import StatsCounter from "@/components/Sections/StatsCounter";
import ClientLogos from "@/components/Sections/ClientLogos";
import FAQ from "@/components/Sections/FAQ";
import Newsletter from "@/components/Sections/Newsletter";
import CTA from "@/components/Sections/CTA";

export const metadata: Metadata = {
  title: "Build Your Website | Custom Web Design & Development - Mitgub",
  description: "Professional web design and development services. Custom animated websites with high conversion rates. Serving clients worldwide. Get your website built today!",
  keywords: "build website, web design, web development, custom website, website builder, web designer near me, responsive design, animated website",
  openGraph: {
    title: "Build Your Website with Mitgub - Web Design & Development",
    description: "Professional custom web design and development services for businesses worldwide.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black pt-20">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <Hero />
        <StatsCounter />
        <Services />
        <ProcessTimeline />
      </div>
      {/* 3D Character - Full Width */}
      <ThreeCharacter />
      <div className="mx-auto max-w-4xl px-6 py-20">
        <CodeVisualization />
        <FeaturedProjects />
        <ClientLogos />
        <Testimonials />
        <FAQ />
        <Newsletter />
        <CTA />
      </div>
    </main>
  );
}
