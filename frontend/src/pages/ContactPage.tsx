import React, { useEffect } from 'react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import contactHeroSupport from '../assets/images/contact_hero_support_1792742277636.jpg';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Contact Us | Isolative Electricals Private Limited';
  }, []);

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Engineering Team Support Background */}
      <PageHeader
        title="Contact Isolative Electricals"
        subtitle="Reach out to our certified electrical testing and commissioning engineers for technical inquiries, urgent field mobilization, and quotation requests."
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
