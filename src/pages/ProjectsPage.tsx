import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProjectsSection } from '../components/ProjectsSection';
import projectsHeroBg from '../assets/images/projects_hero_infrastructure_1792663775094.jpg';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Our Projects | Isolative Electricals Private Limited';
  }, []);

  const handleEnquireProject = (scopeTitle?: string) => {
    const service = scopeTitle || 'Substation Testing & Commissioning';
    navigate(`/contact?service=${encodeURIComponent(service)}`);
  };

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Golden-Hour Infrastructure Background */}
      <PageHeader
        title="Our Projects &amp; Track Record"
        subtitle="Field execution highlights spanning extra-high-voltage substations, heavy industrial plants, solar power projects, and utility grid interconnections across India."
        breadcrumbCurrent="Our Projects"
        kicker="Demonstrated Field Reliability"
        backgroundImage={projectsHeroBg}
        backgroundOverlayOpacity={0.20}
      />

      {/* Execution Highlights Strip */}
      <section className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#EA5B25] tabular-nums">
                150+
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                Substations Commissioned
              </p>
            </div>

            <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#234075] tabular-nums">
                500+
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                Power Transformers Tested
              </p>
            </div>

            <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#EB962A] tabular-nums">
                400 kV
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                Max Voltage Class Tested
              </p>
            </div>

            <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
              <p className="text-2xl sm:text-3xl font-bold text-emerald-600 tabular-nums">
                100%
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                Safety &amp; Compliance Handover
              </p>
            </div>

            <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center col-span-2 sm:col-span-1 lg:col-span-1">
              <p className="text-2xl sm:text-3xl font-bold text-[#0D9488] tabular-nums">
                2+ GW
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                Solar Block Testing &amp; Commissioning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Interactive Projects Section with Filter Tabs */}
      <ProjectsSection onEnquireSimilarProject={handleEnquireProject} />

      {/* Bottom Project Consultation Banner */}
      <section className="bg-gradient-to-r from-[#0B1528] to-[#16294C] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase">
            Turnkey Pre-Commissioning &amp; Testing Support
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Planning a Substation, Solar Park or Plant Expansion?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our certified testing teams mobilize with high-precision Omicron and Megger test equipment
            to guarantee adherence to utility grid codes and statutory compliance standards.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => handleEnquireProject('Substation Testing & Commissioning')}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors cursor-pointer shadow-xs inline-flex items-center gap-2"
            >
              <span>Enquire For Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
