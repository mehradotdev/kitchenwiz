import HeroSection from '@/components/sections/hero-section';
import Testimonials from '@/components/sections/testimonials';
import ProductLines from '@/components/sections/ProductLines';
import Features from '@/components/sections/features-1';

export default function Home() {
  return (
    <div className="2xl:bg-hero-pattern">
      <HeroSection />
      <Features className="flex sm:hidden" />
      <Testimonials />
      <ProductLines />
    </div>
  );
}
