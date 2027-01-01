import { useSite } from '../data/site';
import React from 'react';
import {
  Zap,
  Shield,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CareersSection } from '../components/CareersSection';


export const CareersPage: React.FC = () => {
  const { PAGE_TEXT: { CareersPage: copy }, PAGE_IMAGES: { careersHeroTeam } } = useSite();

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Engineering Team Collaboration Background */}
      <PageHeader
        title={copy.Careers_at_Isolative_Electricals}
        subtitle={copy.Browse_electrical_engineering_and_field}
        breadcrumbCurrent={copy.Careers}
        kicker={copy.Join_Our_Technical_Engineering_Practice}
        backgroundImage={careersHeroTeam}
        backgroundOverlayOpacity={0.18}
      />

      {/* Why Work With Us Section */}
      <section className="ie-section bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="ie-kicker mb-2">{copy.Engineering_Culture_amp_Growth}</p>
            <h2 className="ie-heading-section text-[#0F2A56]">{copy.Why_Build_Your_Career_at}</h2>
            <p className="mt-2.5 text-[#334155] text-sm sm:text-base">{copy.We_empower_our_engineers_with}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="ie-card p-5 hover:border-[#F7931E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#B44B10] flex items-center justify-center mb-3.5">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F2A56] mb-1.5">{copy.Tier1_Equipment_Access}</h3>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{copy.Work_handson_with_industrystandard_test}</p>
            </div>

            <div className="ie-card p-5 hover:border-[#F7931E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] flex items-center justify-center mb-3.5">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F2A56] mb-1.5">{copy.Uncompromising_Safety_Culture}</h3>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{copy.We_prioritize_engineer_safety_above}</p>
            </div>

            <div className="ie-card p-5 hover:border-[#F7931E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#B44B10] flex items-center justify-center mb-3.5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F2A56] mb-1.5">{copy.Technical_Mentorship}</h3>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{copy.Learn_directly_from_veteran_testing}</p>
            </div>

            <div className="ie-card p-5 hover:border-[#F7931E]/60 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-3.5">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F2A56] mb-1.5">{copy.FastTrack_Growth}</h3>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{copy.Clear_technical_milestones_performance_recognition}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Careers Section (Open Positions & Application Form) */}
      <CareersSection />
    </div>
  );
};
