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
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase mb-2">{copy.Our_Organizational_Compass}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">{copy.Mission_Vision_amp_Core_Technical}</h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">{copy.We_operate_under_the_philosophy}{SITE_CONFIG.tagline}{copy.rdquo}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-[#A5370C] mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{copy.Our_Mission}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{copy.To_deliver_accurate_impartial_and}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#A5370C]">{copy.ZeroTolerance_for_Diagnostic_Compromise}</div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#234075] mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{copy.Our_Vision}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{copy.To_be_Indiaaposs_most_trusted}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#234075]">{copy.Setting_the_Benchmark_for_Field}</div>
            </div>

            {/* Values Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-[#EB962A] mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{copy.Our_Core_Values}</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#A5370C] shrink-0" />
                    <span>{copy.Technical_Rigor_amp_Absolute_Integrity}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#A5370C] shrink-0" />
                    <span>{copy.Uncompromising_Field_Safety_Zero_Incidents}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#A5370C] shrink-0" />
                    <span>{copy.Calibrated_WorldClass_Instrumentation}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#A5370C] shrink-0" />
                    <span>{copy.Rapid_Mobilization_PanIndia}</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#9A460E]">{copy.StandardsDriven_Engineering_Discipline}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Standards & Compliance */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase">{copy.Quality_Assurance_amp_Compliance}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">{copy.Tested_Strictly_According_to_National}</h2>
              <p className="text-slate-600 leading-relaxed text-base">{copy.Every_test_conducted_by_Isolative}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">{copy.IEC_Standards}</span>
                  <p className="text-xs text-slate-600">{copy.IEC_60076_Transformers_IEC_60044}</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">{copy.IEEE_ANSI}</span>
                  <p className="text-xs text-slate-600">{copy.IEEE_C571290_IEEE_C57152_Field}</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">{copy.Bureau_of_Indian_Standards_IS}</span>
                  <p className="text-xs text-slate-600">{copy.IS_2026_Power_Transformers_IS}</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">{copy.Central_Electricity_Authority_CEA}</span>
                  <p className="text-xs text-slate-600">{copy.Measures_Relating_to_Safety_and}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#0B1528] rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden border border-slate-700/60 shadow-xl min-h-[460px] flex flex-col justify-between">
              {/* Full-brightness background image displaying the testing engineer, calibration instruments, and substation */}
              <img loading="lazy" decoding="async"
                src={calibrationSafetyBg}
                alt={copy.Modern_electrical_testing_calibration_instruments}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none brightness-100 contrast-100"
              />
              {/* Light, subtle left-to-right navy gradient (approx. 10–15% average opacity) maintaining text readability while keeping image clearly visible */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#070F1E]/30 via-[#070F1E]/15 to-transparent pointer-events-none" />

              <div className="relative z-10 [text-shadow:_0_1px_4px_rgba(0,0,0,0.85)] flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 text-white">
                    <ShieldCheck className="w-6 h-6 text-[#EB962A] shrink-0 drop-shadow" />
                    <span>{copy.Our_Calibration_amp_Safety_Mandate}</span>
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-6 font-normal drop-shadow-sm">{copy.Accurate_diagnostics_require_uncompromising_measurement}</p>
                  <div className="space-y-3 text-sm text-white font-medium">
                    {/* Semi-transparent info cards with light glass effect allowing background image to be visible */}
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>{copy.Annual_NABL_traceable_calibration_certificates}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>{copy.Certified_HighVoltage_Safety_PPE_insulated}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>{copy.Comprehensive_standardized_testing_report_formats}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/25 flex items-center justify-between">
                  <span className="text-xs text-slate-100 font-medium drop-shadow-sm">{copy.Headquartered_in_Khandala_Satara_MH}</span>
                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-[#EB962A] hover:text-[#ffaa48] transition-colors hover:underline inline-flex items-center gap-1 drop-shadow-sm"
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
      <section className="bg-slate-100 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">{copy.Partner_With_Isolative_Electricals_for}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8 text-base">{copy.Whether_planning_a_precommissioning_testing}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors shadow-xs"
            >{copy.Request_a_Technical_Quote}</Link>
            <Link
              to="/services"
              className="px-6 py-3 text-sm font-semibold text-[#234075] bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
            >{copy.Explore_Our_Services}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
