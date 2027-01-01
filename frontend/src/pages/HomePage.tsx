import { useSite } from '../data/site';
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  ChevronRight,
  PhoneCall,
  CheckCircle,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ClientsSection } from '../components/ClientsSection';


export const HomePage: React.FC = () => {
  const { SITE_CONFIG, PAGE_TEXT: { HomePage: copy } } = useSite();
  const navigate = useNavigate();


  const handleRequestQuote = (serviceName?: string) => {
    if (serviceName) {
      navigate(`/contact?service=${encodeURIComponent(serviceName)}`);
    } else {
      navigate('/contact');
    }
  };

  return (
    <div className="space-y-0">
      {/* 1. Hero / Banner Section */}
      <Hero
        onExploreServices={() => navigate('/services')}
        onRequestQuote={() => handleRequestQuote()}
      />

      {/* 2. Key Engineering Credentials Strip */}
      <section className="bg-white border-b border-[#E2E8F0] py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#B44B10] shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.text_150}</p>
                <p className="text-xs text-[#526075] font-medium">{copy.Substations_Tested}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] flex items-center justify-center text-[#0F2A56] shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.text_500}</p>
                <p className="text-xs text-[#526075] font-medium">{copy.Transformers_Evaluated}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.IEC_amp_IS}</p>
                <p className="text-xs text-[#526075] font-medium">{copy.Strict_Compliance}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction & Corporate Overview */}
      <section className="ie-section bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="ie-kicker">{copy.About_Our_Engineering_Practice}</p>
              <h2 className="ie-heading-section text-[#0F2A56]">{copy.Precision_Testing_Commissioning_amp_HighVoltage}</h2>
              <p className="text-[#334155] leading-relaxed text-sm sm:text-base max-w-2xl font-normal">{copy.Isolative_Electricals_Private_Limited_is}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-start gap-2 text-sm text-[#334155] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                  <span>{copy.Stateoftheart_Omicron_amp_Megger_test}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#334155] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                  <span>{copy.Certified_testing_amp_commissioning_engineers}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#334155] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                  <span>{copy.Rapid_mobilization_for_scheduled_amp}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#334155] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                  <span>{copy.Clear_certified_engineering_compliance_reports}</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-primary shadow-xs whitespace-nowrap shrink-0"
                >
                  <span>{copy.Learn_More_About_Us}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.Explore_Our_Services}</span>
                  <ChevronRight className="w-4 h-4 text-[#B44B10]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full mt-4 lg:mt-0">
              <div className="ie-card p-6 relative overflow-hidden">
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A56] mb-4">{copy.Our_Engineering_Core}</h3>
                <ul className="space-y-4 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[#B44B10] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_01}</span>
                    <div>
                      <strong className="text-[#0F2A56] block font-semibold">{copy.Substation_Commissioning}</strong>{copy.From_11kV_distribution_to_400kV}</div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_02}</span>
                    <div>
                      <strong className="text-[#0F2A56] block font-semibold">{copy.Transformer_Life_Assessment}</strong>{copy.SFRA_Tan_Delta_Winding_Resistance}</div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#F5F7FA] border border-[#E2E8F0] text-[#0F2A56] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_03}</span>
                    <div>
                      <strong className="text-[#0F2A56] block font-semibold">{copy.Protection_amp_Relay_Coordination}</strong>{copy.Numerical_relay_secondary_injection_testing}</div>
                  </li>
                </ul>
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-xs text-[#526075]">{copy.Need_immediate_field_assistance}</span>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A56] hover:text-[#B44B10]"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#B44B10]" />
                    <span>{copy.Call_Hotline}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Valued Clients Horizontal Slideshow */}
      <ClientsSection />

      {/* 5. Why Choose Us Engineering Pillars */}
      <WhyChooseUsSection />

      {/* 6. Call to Action Banner */}
      <section className="ie-cta-band py-12 sm:py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="ie-kicker mb-2">{copy.Fast_Response_nbspnbsp_Calibrated_Equipment}</p>
          <h2 className="ie-heading-section text-[#0F2A56] mb-3 max-w-2xl mx-auto">{copy.Ready_to_Safeguard_Your_Electrical}</h2>
          <p className="text-sm sm:text-base text-[#334155] max-w-2xl mx-auto mb-7 leading-relaxed">{copy.Contact_our_electrical_engineering_team}</p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm ie-btn-primary shadow-xs cursor-pointer"
            >{copy.Get_a_Fast_Quotation}</Link>
            <Link
              to="/about"
              className="px-6 py-3 text-sm ie-btn-secondary cursor-pointer"
            >{copy.Learn_About_Our_Firm}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
