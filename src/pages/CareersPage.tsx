import React, { useEffect } from 'react';
import {
  Zap,
  Shield,
  GraduationCap,
  TrendingUp,
  Users,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CareersSection } from '../components/CareersSection';
import careersHeroTeam from '../assets/images/careers_hero_team_1792742277660.jpg';

export const CareersPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Careers | Isolative Electricals Private Limited';
  }, []);

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Engineering Team Collaboration Background */}
      <PageHeader
        title="Careers at Isolative Electricals"
        subtitle="Be part of an ambitious engineering team delivering precision electrical testing, diagnostics, and high-voltage commissioning across India."
        breadcrumbCurrent="Careers"
        kicker="Join Our Technical Engineering Practice"
        backgroundImage={careersHeroTeam}
        backgroundOverlayOpacity={0.18}
      />

      {/* Why Work With Us Section */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-semibold text-[#EA5B25] tracking-wider uppercase mb-2">
              Engineering Culture &amp; Growth
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Why Build Your Career at Isolative Electricals?
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              We empower our engineers with world-class diagnostic equipment, safety rigor, and real-world high-voltage field challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-orange-100 text-[#EA5B25] flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Tier-1 Equipment Access
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Work hands-on with industry-standard test sets including Omicron Testrano 600,
                CMC 310, Megger Delta 4110, and FRAX 99 SFRA.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#234075] flex items-center justify-center mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Uncompromising Safety Culture
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We prioritize engineer safety above everything else with certified PPE,
                strict LOTO procedures, and continuous safety drills.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-[#EB962A] flex items-center justify-center mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Technical Mentorship
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Learn directly from veteran testing engineers with decades of experience
                in grid substations, relay logic, and transformer analytics.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                Fast-Track Growth
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clear technical milestones, performance recognition, and pan-India project
                leadership opportunities for proactive engineers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Careers Section (Open Positions & Application Form) */}
      <CareersSection />
    </div>
  );
};
