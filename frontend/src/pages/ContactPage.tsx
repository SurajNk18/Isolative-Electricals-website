import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
const contactHeroSupport = '/assets/images/contact_hero_support_1792742277636.webp';

export const ContactPage: React.FC = () => {

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Engineering Team Support Background */}
      <PageHeader
        title="Contact Isolative Electricals"
        subtitle="Contact our team in Khandala, Satara, or request a quotation for electrical testing and commissioning at your site."
        breadcrumbCurrent="Contact Us"
        kicker="Pan-India Testing & Commissioning Support"
        backgroundImage={contactHeroSupport}
        backgroundOverlayOpacity={0.2}
      />

      {/* Main Interactive Contact Section */}
      <ContactSection />
    </div>
  );
};
