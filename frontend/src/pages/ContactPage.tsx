import { useSite } from '../data/site';
import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';


export const ContactPage: React.FC = () => {
  const { PAGE_TEXT: { ContactPage: copy }, PAGE_IMAGES: { contactHeroSupport } } = useSite();

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Engineering Team Support Background */}
      <PageHeader
        title={copy.Contact_Isolative_Electricals}
        subtitle={copy.Contact_our_team_in_Khandala}
        breadcrumbCurrent={copy.Contact_Us}
        kicker={copy.PanIndia_Testing_Commissioning_Support}
        backgroundImage={contactHeroSupport}
        backgroundOverlayOpacity={0.2}
      />

      {/* Main Interactive Contact Section */}
      <ContactSection />
    </div>
  );
};
