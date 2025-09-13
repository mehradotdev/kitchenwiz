import HeroSection from '@/components/hero-section';
import Testimonials from '@/components/testimonials';
import ContentSection from '@/components/content-4';
import Features from '@/components/features-1';

export default function Home() {
  return (
    <div className="2xl:bg-hero-pattern">
      <HeroSection />
      <Features className="flex sm:hidden" />
      <Testimonials />
      <ContentSection />
    </div>
  );
}
