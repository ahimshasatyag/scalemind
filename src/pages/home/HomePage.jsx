import { Navbar } from '@/components/layout';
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

        {/* Stage 5: Rectangular inversion transition + 3-column alternating Testimonials */}
        <TestimonialsSection />

        {/* Stage 6: Tilted entry Our Team section */}
        <OurTeamSection />

        {/* Stage 7: 4-plan Pricing section (Website, Mobile, Desain, Website & Mobile) */}
        <PricingSection />

        {/* Stage 8: Full-color Other Products showcase with concave notch cards */}
        <OtherProductsSection />

        {/* Stage 9: Contact section with MorphSubmitButton */}
        <ContactSection />
      </main>
    </div>
  );
}
