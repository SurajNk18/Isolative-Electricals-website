import { useSite } from '../data/site';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProjectsSection } from '../components/ProjectsSection';


export const ProjectsPage: React.FC = () => {
  const { PAGE_TEXT: { ProjectsPage: copy }, PAGE_IMAGES: { projectsHeroBg } } = useSite();
  const navigate = useNavigate();


  const handleEnquireProject = (scopeTitle?: string) => {
    const service = scopeTitle || 'Substation Testing & Commissioning';
    navigate(`/contact?service=${encodeURIComponent(service)}`);
  };

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Golden-Hour Infrastructure Background */}
      <PageHeader
        title={copy.Our_Projects_amp_Track_Record}
        subtitle={copy.Explore_electrical_testing_projects_by}
        breadcrumbCurrent={copy.Our_Projects}
        kicker={copy.Demonstrated_Field_Reliability}
        backgroundImage={projectsHeroBg}
        backgroundOverlayOpacity={0.20}
      />

      {/* Execution Highlights Strip */}
      <section className="bg-white border-b border-[#E2E8F0] py-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="text-center p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col justify-center">
              <p className="text-xl sm:text-2xl font-bold text-[#B44B10] tabular-nums">{copy.text_150}</p>
              <p className="text-xs text-[#334155] font-medium mt-1 leading-snug">{copy.Substations_Commissioned}</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col justify-center">
              <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.text_500}</p>
              <p className="text-xs text-[#334155] font-medium mt-1 leading-snug">{copy.Power_Transformers_Tested}</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col justify-center">
              <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.text_400_kV}</p>
              <p className="text-xs text-[#334155] font-medium mt-1 leading-snug">{copy.Max_Voltage_Class_Tested}</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col justify-center">
              <p className="text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums">{copy.text_100}</p>
              <p className="text-xs text-[#334155] font-medium mt-1 leading-snug">{copy.Safety_amp_Compliance_Handover}</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col justify-center col-span-2 sm:col-span-1 lg:col-span-1">
              <p className="text-xl sm:text-2xl font-bold text-[#0F2A56] tabular-nums">{copy.text_2_GW}</p>
              <p className="text-xs text-[#334155] font-medium mt-1 leading-snug">{copy.Solar_Block_Testing_amp_Commissioning}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Interactive Projects Section with Filter Tabs */}
      <ProjectsSection onEnquireSimilarProject={handleEnquireProject} />

      {/* Bottom Project Consultation Banner */}
      <section className="ie-cta-band bg-white border-t border-[#E2E8F0] py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <p className="ie-kicker">{copy.Turnkey_PreCommissioning_amp_Testing_Support}</p>
          <h2 className="ie-heading-section text-[#0F2A56]">{copy.Planning_a_Substation_Solar_Park}</h2>
          <p className="text-[#334155] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{copy.Our_certified_testing_teams_mobilize}</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleEnquireProject('Substation Testing & Commissioning')}
              className="px-6 py-3 text-sm ie-btn-primary cursor-pointer shadow-xs inline-flex items-center gap-2"
            >
              <span>{copy.Enquire_For_Your_Project}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
