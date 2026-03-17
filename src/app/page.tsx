import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedExperience from "@/components/FeaturedExperience";
import ServicesGrid from "@/components/ServicesGrid";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FadeIn>
          <FeaturedExperience />
        </FadeIn>
        <FadeIn>
          <ServicesGrid />
        </FadeIn>
        <FadeIn>
          <About />
        </FadeIn>
        <FadeIn>
          <Contact />
        </FadeIn>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
