import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { TopicStrip } from '../components/home/TopicStrip';
import { PlatformModulesSection } from '../components/home/PlatformModulesSection';
import { SpendIntelligenceSection } from '../components/home/SpendIntelligenceSection';
import { PurchasingStorySection } from '../components/home/PurchasingStorySection';
import { WorkflowWalkthroughSection } from '../components/home/WorkflowWalkthroughSection';
import { PeopleVisibilitySection } from '../components/home/PeopleVisibilitySection';
import { PrinciplesSection } from '../components/home/PrinciplesSection';
import { FaqSection } from '../components/home/FaqSection';
import { ClosingCtaSection } from '../components/home/ClosingCtaSection';
import { DemoEnquirySection } from '../components/home/DemoEnquirySection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Connected Purchasing & Spend Intelligence"
        description="Meet Nido: corporate essentials and integrated services, with a connected view of procurement, vendors, inventory and operations."
      />

      <HeroSection />
      <TopicStrip />
      <PlatformModulesSection />
      <SpendIntelligenceSection />
      <PurchasingStorySection />
      <WorkflowWalkthroughSection />
      <PeopleVisibilitySection />
      <PrinciplesSection />
      <FaqSection />
      <ClosingCtaSection />
      <DemoEnquirySection />
    </>
  );
};
