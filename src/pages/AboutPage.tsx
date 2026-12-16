import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Cpu,
  FileCheck,
  Compass,
  Award,
  Zap,
  ArrowRight,
  Target,
  Eye,
  Check,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';
import { SITE_CONFIG } from '../data/companyData';
import calibrationSafetyBg from '../assets/images/calibration_safety_bg_1792396951705.jpg';
import aboutHeroEngineers from '../assets/images/about_engineers_substation_golden_hour_1792662528643.jpg';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'About Us | Isolative Electricals Private Limited';
  }, []);

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Golden-Hour Substation Engineers Background */}
      <PageHeader
        title="About Isolative Electricals"
        subtitle="Specialized electrical testing, commissioning, diagnostics, and maintenance solutions engineered for high-voltage power grids, substations, and industrial manufacturing plants."
        breadcrumbCurrent="About Us"
        kicker="Corporate Profile &amp; Engineering Excellence"
        backgroundImage={aboutHeroEngineers}
        backgroundOverlayOpacity={0.25}
      />

      {/* Main About Editorial Section */}
      <AboutSection onExploreServices={() => navigate('/services')} />

      {/* Mission, Vision & Guiding Philosophy */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold text-[#EA5B25] tracking-wider uppercase mb-2">
              Our Organizational Compass
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Mission, Vision &amp; Core Technical Values
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              We operate under the philosophy: &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-[#EA5B25] mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To deliver accurate, impartial, and standard-compliant electrical testing,
                  pre-commissioning, and diagnostic services that identify incipient asset faults
                  early, maximize substation uptime, and safeguard personnel and power apparatus.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#EA5B25]">
                Zero-Tolerance for Diagnostic Compromise
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#234075] mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To be India&apos;s most trusted electrical testing and commissioning partner,
                  recognized by power utilities, heavy industrial manufacturers, and renewable EPCs
                  for technical depth, world-class test equipment, and swift mobilization.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#234075]">
                Setting the Benchmark for Field Testing
              </div>
            </div>

            {/* Values Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-[#EB962A] mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  Our Core Values
                </h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#EA5B25] shrink-0" />
                    <span>Technical Rigor &amp; Absolute Integrity</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#EA5B25] shrink-0" />
                    <span>Uncompromising Field Safety (Zero Incidents)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#EA5B25] shrink-0" />
                    <span>Calibrated, World-Class Instrumentation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#EA5B25] shrink-0" />
                    <span>Rapid Mobilization Pan-India</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#EB962A]">
                Standards-Driven Engineering Discipline
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Standards & Compliance */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#EA5B25] tracking-wider uppercase">
                Quality Assurance &amp; Compliance
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Tested Strictly According to National &amp; International Standards
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Every test conducted by Isolative Electricals adheres strictly to standardized
                protocols, ensuring that test results are repeatable, auditable, and acceptable to
                power utilities, insurance underwriters, and plant management.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">
                    IEC Standards
                  </span>
                  <p className="text-xs text-slate-600">
                    IEC 60076 (Transformers), IEC 60044 / 61869 (Instrument Transformers), IEC 60255 (Protection Relays).
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">
                    IEEE / ANSI
                  </span>
                  <p className="text-xs text-slate-600">
                    IEEE C57.12.90, IEEE C57.152 (Field Diagnostic Guide), IEEE 62 for Substation Apparatus.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">
                    Bureau of Indian Standards (IS)
                  </span>
                  <p className="text-xs text-slate-600">
                    IS 2026 (Power Transformers), IS 2705 (CTs), IS 3156 (PTs), IS 1866 (Transformer Oil Maintenance).
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-[#234075] uppercase block mb-1">
                    Central Electricity Authority (CEA)
                  </span>
                  <p className="text-xs text-slate-600">
                    Measures Relating to Safety and Electric Supply Regulations, 2010 and Substation Grid Codes.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#0B1528] rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden border border-slate-700/60 shadow-xl min-h-[460px] flex flex-col justify-between">
              {/* Full-brightness background image displaying the testing engineer, calibration instruments, and substation */}
              <img
                src={calibrationSafetyBg}
                alt="Modern electrical testing, calibration instruments and substation commissioning"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none brightness-100 contrast-100"
              />
              {/* Light, subtle left-to-right navy gradient (approx. 10–15% average opacity) maintaining text readability while keeping image clearly visible */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#070F1E]/30 via-[#070F1E]/15 to-transparent pointer-events-none" />

              <div className="relative z-10 [text-shadow:_0_1px_4px_rgba(0,0,0,0.85)] flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 text-white">
                    <ShieldCheck className="w-6 h-6 text-[#EB962A] shrink-0 drop-shadow" />
                    <span>Our Calibration &amp; Safety Mandate</span>
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-6 font-normal drop-shadow-sm">
                    Accurate diagnostics require uncompromising measurement confidence. All of our primary
                    and secondary injection kits, frequency response analyzers, tan delta bridges, and
                    micro-ohmmeters are calibrated annually with traceable NABL certification.
                  </p>
                  <div className="space-y-3 text-sm text-white font-medium">
                    {/* Semi-transparent info cards with light glass effect allowing background image to be visible */}
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>Annual NABL traceable calibration certificates for every field kit</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>Certified High-Voltage Safety PPE, insulated mats &amp; grounding sets</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-950/25 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-sm transition-colors hover:bg-slate-950/35">
                      <CheckCircle2 className="w-5 h-5 text-[#EB962A] shrink-0" />
                      <span>Comprehensive standardized testing report formats with raw test data</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/25 flex items-center justify-between">
                  <span className="text-xs text-slate-100 font-medium drop-shadow-sm">Headquartered in Khandala, Satara (MH)</span>
                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-[#EB962A] hover:text-[#ffaa48] transition-colors hover:underline inline-flex items-center gap-1 drop-shadow-sm"
                  >
                    <span>Contact Our Engineers</span>
                    <span>&rarr;</span>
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
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">
            Partner With Isolative Electricals for Your Next Testing Project
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8 text-base">
            Whether planning a pre-commissioning testing campaign or requiring urgent condition
            assessment on a critical transformer, our team is equipped to support you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors shadow-xs"
            >
              Request a Technical Quote
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 text-sm font-semibold text-[#234075] bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
