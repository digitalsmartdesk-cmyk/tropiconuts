import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import RangeBanner from "@/components/RangeBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import WhySection from "@/components/WhySection";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header active="home" />
      <main>
        <Hero />
        <TrustBar />
        <RangeBanner />
        <FeaturedProducts />
        <BrandStory />
        <WhySection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
