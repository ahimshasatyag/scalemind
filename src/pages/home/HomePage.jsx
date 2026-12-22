import { useEffect, useRef, useState } from 'react';
import { Footer, Navbar } from '@/components/layout';
import { BackToTopButton } from '@/components/shared';
import { ContactSection } from '@/features/contact';
import {
  CertificationTrustSection,
  HomeHero,
  OtherProductsSection,
  OurTeamSection,
  PricingSection,
  TestimonialsSection,
  WorkflowStepsSection,
} from '@/features/home';
import { ServicesSection } from '@/features/services';

export function HomePage() {
  const otherProductsPinRef = useRef(null);
  const [otherProductsStickyTop, setOtherProductsStickyTop] = useState(0);

  useEffect(() => {
    const el = otherProductsPinRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const updateStickyTop = () => {
      const nextTop = Math.min(0, Math.round(window.innerHeight - el.offsetHeight));
      setOtherProductsStickyTop((prev) => (prev === nextTop ? prev : nextTop));
    };

    updateStickyTop();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateStickyTop)
        : null;
    resizeObserver?.observe(el);
    window.addEventListener('resize', updateStickyTop, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateStickyTop);
    };
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-bg text-fg">
      <Navbar />

      <main className="relative overflow-x-clip bg-bg text-fg">
        {/* Stage 1 + 2: Hero curtain lifting to uncover pinned Verified to Trust section */}
        <div className="relative">
          <div className="relative z-20 bg-bg shadow-[0_24px_60px_rgba(8,8,8,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <HomeHero />
          </div>
          <CertificationTrustSection />
        </div>

        {/* Stage 3: Rising blue glow wave transition + responsive snake workflow steps */}
        <WorkflowStepsSection />

        {/* Stage 4: Vertical parallax Services section (Website, Mobile, Desain) */}
        <ServicesSection />

        {/* Stage 5 + 6: Rectangular inversion transition + Testimonials & Our Team sharing the inverted container */}
        <div className="bg-primary dark:bg-light">
          <TestimonialsSection />
          <OurTeamSection />
        </div>

        {/* Stage 7: Tilted entry 4-plan Pricing section (Website, Mobile, Desain, Website & Mobile) */}
        <PricingSection />

        {/* Stage 8 + 9: Pinned Other Products section covered by rising Contact curtain (mobile + desktop) */}
        <div className="relative">
          <div
            ref={otherProductsPinRef}
            style={{ top: `${otherProductsStickyTop}px` }}
            className="sticky z-10"
          >
            <OtherProductsSection />
          </div>
          <div className="relative z-20 bg-bg shadow-[0_-24px_60px_rgba(8,8,8,0.14)] dark:shadow-[0_-24px_60px_rgba(0,0,0,0.65)]">
            <ContactSection />
            <Footer />
          </div>
        </div>
      </main>

      <BackToTopButton />
    </div>
  );
}
