import HeroCarousel from "@/components/home/HeroCarousel";
import LandingScrollProgress from "@/components/home/LandingScrollProgress";
import Statistics from "@/components/home/Statistics";
import HowItWorks from "@/components/home/HowItWorks";
import Features from "@/components/home/Features";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <LandingScrollProgress />
      <HeroCarousel />
      <Statistics />
      <HowItWorks />
      <Features />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}
