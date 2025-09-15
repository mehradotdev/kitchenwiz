import HeroSection from '@/components/sections/hero-section';
import Testimonials from '@/components/sections/testimonials';
import ProductLines from '@/components/sections/ProductLines';
import Features from '@/components/sections/features-1';
import WeeklyMenu from '@/components/sections/WeeklyMenu';
import CallToAction from '@/components/sections/CallToAction';
import FAQ from '@/components/sections/FAQ';

export default function Home() {
  return (
    <div className="2xl:bg-hero-pattern">
      <HeroSection />
      <Features className="flex sm:hidden" />
      <Testimonials />
      <ProductLines />
      <WeeklyMenu />
      <FAQ />
      <CallToAction />
    </div>
  );
}
