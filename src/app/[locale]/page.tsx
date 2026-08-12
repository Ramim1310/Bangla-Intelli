import { AboutSection } from '@/components/sections/about';
import { CommitmentSection } from '@/components/sections/commitment';
import { ContactSection } from '@/components/sections/contact';
import { CoreValuesSection } from '@/components/sections/core-values';
import { GoalsSection } from '@/components/sections/goals';
import { HeroSection } from '@/components/sections/hero';
import { ProcessSection } from '@/components/sections/process';
import { ServicesSection } from '@/components/sections/services';
import { TargetClientsSection } from '@/components/sections/target-clients';
import { VisionMissionSection } from '@/components/sections/vision-mission';
import { WhyUsSection } from '@/components/sections/why-us';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <CoreValuesSection />
      <GoalsSection />
      <TargetClientsSection />
      <VisionMissionSection />
      <CommitmentSection />
      <ContactSection />
    </main>
  );
}
