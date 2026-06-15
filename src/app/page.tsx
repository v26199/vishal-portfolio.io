import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ExperiencePreview } from "@/components/sections/ExperiencePreview";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent text-foreground">
        <Hero />
        <TrustBar />
        <ServicesPreview />
        <FeaturedProjects />
        <ExperiencePreview />
        <BlogPreview />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

