import React, { useEffect } from 'react';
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
import { SITE_CONFIG } from '../data/companyData';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title =
      'Isolative Electricals Private Limited | Electrical Testing & Commissioning';
  }, []);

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
              <div className="w-11 h-11 rounded-lg bg-orange-100 flex items-center justify-center text-[#EA5B25] shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                  150+
                </p>
                <p className="text-xs text-slate-500 font-medium">Substations Tested</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-11 h-11 rounded-lg bg-blue-100 flex items-center justify-center text-[#234075] shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                  500+
                </p>
                <p className="text-xs text-slate-500 font-medium">Transformers Evaluated</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
              <div className="w-11 h-11 rounded-lg bg-amber-100 flex items-center justify-center text-[#EB962A] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                  IEC &amp; IS
                </p>
                <p className="text-xs text-slate-500 font-medium">Strict Compliance</p>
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
              <p className="text-xs font-semibold text-[#EA5B25] tracking-wider uppercase">
                About Our Engineering Practice
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] leading-tight tracking-tight">
                Precision Testing, Commissioning &amp; High-Voltage Diagnostics Across India
              </h2>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg max-w-2xl font-normal">
                Isolative Electricals Private Limited is an engineering firm specializing in
                comprehensive electrical testing, pre-commissioning, maintenance, and asset health
                diagnostics. We safeguard critical electrical infrastructure across power utilities,
                steel mills, renewable energy parks, chemical plants, and heavy manufacturing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                  <span>State-of-the-art Omicron &amp; Megger test kits</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                  <span>Certified testing &amp; commissioning engineers</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                  <span>Rapid mobilization for scheduled &amp; emergency testing</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                  <span>Clear, certified engineering compliance reports</span>
                </div>
              </div>
              <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#234075] hover:bg-[#1a315b] rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#EA5B25] hover:text-[#d44d1b] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full mt-6 lg:mt-0">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none" />
                <h3 className="text-lg font-bold text-[#0F172A] mb-4">
                  Our Engineering Core
                </h3>
                <ul className="space-y-4 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-[#EA5B25] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      01
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Substation Commissioning:</strong>
                      From 11kV distribution to 400kV extra-high-voltage grid substations.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#234075] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      02
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Transformer Life Assessment:</strong>
                      SFRA, Tan Delta, Winding Resistance, Turns Ratio, and Oil BDV.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-[#EB962A] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      03
                    </span>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Protection &amp; Relay Coordination:</strong>
                      Numerical relay secondary injection testing and trip scheme verification.
                    </div>
                  </li>
                </ul>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Need immediate field assistance?</span>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA5B25] hover:text-[#d44d1b]"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Hotline</span>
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
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase mb-3">
            Fast Response &nbsp;·&nbsp; Calibrated Equipment &nbsp;·&nbsp; Pan-India Reach
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-5 max-w-3xl mx-auto">
            Ready to Safeguard Your Electrical Infrastructure?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Contact our electrical engineering team today for technical consultation,
            annual maintenance testing, or pre-commissioning verification.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-all shadow-md cursor-pointer"
            >
              Get a Fast Quotation
            </Link>
            <Link
              to="/about"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors cursor-pointer"
            >
              Learn About Our Firm
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
