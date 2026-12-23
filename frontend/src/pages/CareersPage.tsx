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
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase mb-2">{copy.Engineering_Culture_amp_Growth}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">{copy.Why_Build_Your_Career_at}</h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">{copy.We_empower_our_engineers_with}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-orange-100 text-[#A5370C] flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">{copy.Tier1_Equipment_Access}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{copy.Work_handson_with_industrystandard_test}</p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#234075] flex items-center justify-center mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">{copy.Uncompromising_Safety_Culture}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{copy.We_prioritize_engineer_safety_above}</p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-[#EB962A] flex items-center justify-center mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">{copy.Technical_Mentorship}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{copy.Learn_directly_from_veteran_testing}</p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">{copy.FastTrack_Growth}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{copy.Clear_technical_milestones_performance_recognition}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Careers Section (Open Positions & Application Form) */}
      <CareersSection />
    </div>
  );
};
