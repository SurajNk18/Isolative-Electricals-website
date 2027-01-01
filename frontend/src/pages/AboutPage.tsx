import { useSite } from '../data/site';
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Compass,
  Target,
  Eye,
  Check,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';




export const AboutPage: React.FC = () => {
  const { SITE_CONFIG, PAGE_TEXT: { AboutPage: copy }, PAGE_IMAGES: { calibrationSafetyBg, aboutHeroEngineers } } = useSite();
  const navigate = useNavigate();


  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Golden-Hour Substation Engineers Background */}
      <PageHeader
        title={copy.About_Isolative_Electricals}
        subtitle={copy.Meet_the_electrical_testing_team}
        breadcrumbCurrent={copy.About_Us}
        kicker={copy.Corporate_Profile_amp_Engineering_Excellence}
        backgroundImage={aboutHeroEngineers}
        backgroundOverlayOpacity={0.25}
      />

      {/* Main About Editorial Section */}
      <AboutSection onExploreServices={() => navigate('/services')} />

      {/* Mission, Vision & Guiding Philosophy */}
      <section className="ie-section bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="ie-kicker mb-2">{copy.Our_Organizational_Compass}</p>
            <h2 className="ie-heading-section text-[#0F2A56]">{copy.Mission_Vision_amp_Core_Technical}</h2>
            <p className="mt-2.5 text-[#334155] text-sm sm:text-base">{copy.We_operate_under_the_philosophy}{SITE_CONFIG.tagline}{copy.rdquo}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mission Card */}
            <div className="ie-card p-6 flex flex-col justify-between hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#B44B10] mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A56] mb-2">{copy.Our_Mission}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{copy.To_deliver_accurate_impartial_and}</p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] text-xs font-semibold text-[#B44B10]">{copy.ZeroTolerance_for_Diagnostic_Compromise}</div>
            </div>

            {/* Vision Card */}
            <div className="ie-card p-6 flex flex-col justify-between hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] flex items-center justify-center text-[#0F2A56] mb-4">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A56] mb-2">{copy.Our_Vision}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{copy.To_be_Indiaaposs_most_trusted}</p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] text-xs font-semibold text-[#0F2A56]">{copy.Setting_the_Benchmark_for_Field}</div>
            </div>

            {/* Values Card */}
            <div className="ie-card p-6 flex flex-col justify-between hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#B44B10] mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A56] mb-2">{copy.Our_Core_Values}</h3>
                <ul className="space-y-1.5 text-sm text-[#334155]">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B44B10] shrink-0" />
                    <span>{copy.Technical_Rigor_amp_Absolute_Integrity}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B44B10] shrink-0" />
                    <span>{copy.Uncompromising_Field_Safety_Zero_Incidents}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B44B10] shrink-0" />
                    <span>{copy.Calibrated_WorldClass_Instrumentation}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B44B10] shrink-0" />
                    <span>{copy.Rapid_Mobilization_PanIndia}</span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] text-xs font-semibold text-[#B44B10]">{copy.StandardsDriven_Engineering_Discipline}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Standards & Compliance */}
      <section className="ie-section bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="ie-kicker">{copy.Quality_Assurance_amp_Compliance}</p>
              <h2 className="ie-heading-section text-[#0F2A56]">{copy.Tested_Strictly_According_to_National}</h2>
              <p className="text-[#334155] leading-relaxed text-sm sm:text-base">{copy.Every_test_conducted_by_Isolative}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#0F2A56] uppercase block mb-1">{copy.IEC_Standards}</span>
                  <p className="text-xs text-[#334155]">{copy.IEC_60076_Transformers_IEC_60044}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#0F2A56] uppercase block mb-1">{copy.IEEE_ANSI}</span>
                  <p className="text-xs text-[#334155]">{copy.IEEE_C571290_IEEE_C57152_Field}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#0F2A56] uppercase block mb-1">{copy.Bureau_of_Indian_Standards_IS}</span>
                  <p className="text-xs text-[#334155]">{copy.IS_2026_Power_Transformers_IS}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#0F2A56] uppercase block mb-1">{copy.Central_Electricity_Authority_CEA}</span>
                  <p className="text-xs text-[#334155]">{copy.Measures_Relating_to_Safety_and}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#0F2A56] rounded-xl p-6 sm:p-7 text-white relative overflow-hidden border border-[#1C3D75] shadow-md min-h-[380px] flex flex-col justify-between">
              <img loading="lazy" decoding="async"
                src={calibrationSafetyBg}
                alt={copy.Modern_electrical_testing_calibration_instruments}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none brightness-100 contrast-100"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#091B38]/75 via-[#0F2A56]/45 to-[#0F2A56]/20 pointer-events-none" />

              <div className="relative z-10 [text-shadow:_0_1px_4px_rgba(0,0,0,0.85)] flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-white">
                    <ShieldCheck className="w-5 h-5 text-[#F7931E] shrink-0 drop-shadow" />
                    <span>{copy.Our_Calibration_amp_Safety_Mandate}</span>
                  </h3>
                  <p className="text-sm text-white/95 leading-relaxed mb-4 font-normal drop-shadow-sm">{copy.Accurate_diagnostics_require_uncompromising_measurement}</p>
                  <div className="space-y-2.5 text-sm text-white font-medium">
                    <div className="flex items-center gap-2.5 bg-[#091B38]/55 backdrop-blur-md p-2.5 rounded-lg border border-white/20 shadow-xs transition-colors hover:bg-[#091B38]/70">
                      <CheckCircle2 className="w-4 h-4 text-[#F7931E] shrink-0" />
                      <span>{copy.Annual_NABL_traceable_calibration_certificates}</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#091B38]/55 backdrop-blur-md p-2.5 rounded-lg border border-white/20 shadow-xs transition-colors hover:bg-[#091B38]/70">
                      <CheckCircle2 className="w-4 h-4 text-[#F7931E] shrink-0" />
                      <span>{copy.Certified_HighVoltage_Safety_PPE_insulated}</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#091B38]/55 backdrop-blur-md p-2.5 rounded-lg border border-white/20 shadow-xs transition-colors hover:bg-[#091B38]/70">
                      <CheckCircle2 className="w-4 h-4 text-[#F7931E] shrink-0" />
                      <span>{copy.Comprehensive_standardized_testing_report_formats}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between">
                  <span className="text-xs text-slate-100 font-medium drop-shadow-sm">{copy.Headquartered_in_Khandala_Satara_MH}</span>
                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-[#F7931E] hover:text-white transition-colors hover:underline inline-flex items-center gap-1 drop-shadow-sm"
                  >
                    <span>{copy.Contact_Our_Engineers}</span>
                    <span>{copy.rarr}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="ie-cta-band py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="ie-heading-section text-[#0F2A56] mb-2">{copy.Partner_With_Isolative_Electricals_for}</h2>
          <p className="text-[#334155] max-w-2xl mx-auto mb-6 text-sm sm:text-base">{copy.Whether_planning_a_precommissioning_testing}</p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm ie-btn-primary shadow-xs"
            >{copy.Request_a_Technical_Quote}</Link>
            <Link
              to="/services"
              className="px-6 py-3 text-sm ie-btn-secondary"
            >{copy.Explore_Our_Services}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
