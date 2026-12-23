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
      <section className="bg-white border-b border-slate-200/80 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-11 h-11 rounded-lg bg-orange-100 flex items-center justify-center text-[#A5370C] shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{copy.text_150}</p>
                <p className="text-xs text-slate-500 font-medium">{copy.Substations_Tested}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-11 h-11 rounded-lg bg-blue-100 flex items-center justify-center text-[#234075] shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{copy.text_500}</p>
                <p className="text-xs text-slate-500 font-medium">{copy.Transformers_Evaluated}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-11 h-11 rounded-lg bg-amber-100 flex items-center justify-center text-[#EB962A] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{copy.IEC_amp_IS}</p>
                <p className="text-xs text-slate-500 font-medium">{copy.Strict_Compliance}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction & Corporate Overview */}
      <section className="py-14 sm:py-16 lg:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase">{copy.About_Our_Engineering_Practice}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] leading-tight tracking-tight">{copy.Precision_Testing_Commissioning_amp_HighVoltage}</h2>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg max-w-2xl font-normal">{copy.Isolative_Electricals_Private_Limited_is}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                  <span>{copy.Stateoftheart_Omicron_amp_Megger_test}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                  <span>{copy.Certified_testing_amp_commissioning_engineers}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                  <span>{copy.Rapid_mobilization_for_scheduled_amp}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                  <span>{copy.Clear_certified_engineering_compliance_reports}</span>
                </div>
              </div>
              <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#234075] hover:bg-[#1a315b] rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0"
                >
                  <span>{copy.Learn_More_About_Us}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#A5370C] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.Explore_Our_Services}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full mt-6 lg:mt-0">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none" />
                <h3 className="text-lg font-bold text-[#0F172A] mb-4">{copy.Our_Engineering_Core}</h3>
                <ul className="space-y-4 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-[#A5370C] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_01}</span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">{copy.Substation_Commissioning}</strong>{copy.From_11kV_distribution_to_400kV}</div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#234075] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_02}</span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">{copy.Transformer_Life_Assessment}</strong>{copy.SFRA_Tan_Delta_Winding_Resistance}</div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-[#9A460E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{copy.text_03}</span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">{copy.Protection_amp_Relay_Coordination}</strong>{copy.Numerical_relay_secondary_injection_testing}</div>
                  </li>
                </ul>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{copy.Need_immediate_field_assistance}</span>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A5370C] hover:text-[#9A3412]"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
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
      <section className="bg-gradient-to-r from-[#0B1528] via-[#16294C] to-[#234075] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase mb-3">{copy.Fast_Response_nbspnbsp_Calibrated_Equipment}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-5 max-w-3xl mx-auto">{copy.Ready_to_Safeguard_Your_Electrical}</h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">{copy.Contact_our_electrical_engineering_team}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-all shadow-md cursor-pointer"
            >{copy.Get_a_Fast_Quotation}</Link>
            <Link
              to="/about"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors cursor-pointer"
            >{copy.Learn_About_Our_Firm}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
