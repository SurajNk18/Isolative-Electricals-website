import { useSite } from '../data/site';
import { Modal } from '../components/Modal';
import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Zap,
  Building2,
  ArrowRight,
  X,
  CheckCircle2,
  Sun,
  Layers,
  TrainFront,
  Factory,
  ArrowUpDown,
  Search,
  ChevronUp,
  ChevronDown,
  Info,
} from 'lucide-react';
import { ProjectItem, PublicProjectCategoryTab, getNormalizedCapacity } from '../data/companyData';

interface ProjectsSectionProps {
  onEnquireSimilarProject: (scopeTitle: string) => void;
}

type SortField = 'srNo' | 'name' | 'location' | 'capacity';
type SortOrder = 'asc' | 'desc';

interface CategoryTabConfig {
  id: PublicProjectCategoryTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const CATEGORY_TABS: CategoryTabConfig[] = [
  { id: 'all', label: 'All Projects', icon: Layers },
  { id: 'solar', label: 'Solar / Windmill Projects', icon: Sun },
  { id: 'substation', label: 'Substation Projects', icon: Zap },
  { id: 'msedcl', label: 'MSEDCL Projects', icon: Building2 },
  { id: 'railway', label: 'Railway Projects', icon: TrainFront },
  { id: 'sugar-cogen', label: 'Sugar Cogen Projects', icon: Factory },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onEnquireSimilarProject,
}) => {
  const { CATEGORY_INTRO_CONFIG, PROJECTS_LIST, PROJECTS_SECTION_CONFIG, PAGE_TEXT: { ProjectsSection: copy } } = useSite();
  const [activeTab, setActiveTab] = useState<PublicProjectCategoryTab>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<SortField>('capacity');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selection, setSelectedProject] = useState<ProjectItem | null>(null);
  const selectedProject = PROJECTS_LIST.find(row => row.id === selection?.id);

  // Category counts based on total list
  const categoryCounts = useMemo(() => {
    const counts: Record<PublicProjectCategoryTab, number> = {
      all: PROJECTS_LIST.length,
      solar: PROJECTS_LIST.filter((p) => p.category === 'solar').length,
      substation: PROJECTS_LIST.filter((p) => p.category === 'substation').length,
      msedcl: PROJECTS_LIST.filter((p) => p.category === 'msedcl').length,
      railway: PROJECTS_LIST.filter((p) => p.category === 'railway').length,
      'sugar-cogen': PROJECTS_LIST.filter((p) => p.category === 'sugar-cogen').length,
    };
    return counts;
  }, [PROJECTS_LIST]);

  // Filter projects by category and search
  const filteredProjects = useMemo(() => {
    return PROJECTS_LIST.filter((project) => {
      // Category tab match
      const matchesCategory =
        activeTab === 'all' ? true : project.category === activeTab;
      if (!matchesCategory) return false;

      // Search match
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const inName = project.projectName.toLowerCase().includes(q);
      const inLocation = project.location.toLowerCase().includes(q);
      const inCapVolt = project.capacityOrVoltage.toLowerCase().includes(q);
      const inScope = project.scopeOfWork.toLowerCase().includes(q);
      const inClient = project.client?.toLowerCase().includes(q) || false;
      const inAssoc = project.associatedCompany?.toLowerCase().includes(q) || false;

      return inName || inLocation || inCapVolt || inScope || inClient || inAssoc;
    });
  }, [activeTab, searchQuery, PROJECTS_LIST]);

  // Sort projects
  const sortedProjects = useMemo(() => {
    return [...filteredProjects].sort((a, b) => {
      if (sortField === 'name') {
        const cmp = a.projectName.localeCompare(b.projectName);
        return sortOrder === 'asc' ? cmp : -cmp;
      }
      if (sortField === 'location') {
        const cmp = a.location.localeCompare(b.location);
        return sortOrder === 'asc' ? cmp : -cmp;
      }
      if (sortField === 'capacity') {
        const capA = getNormalizedCapacity(a);
        const capB = getNormalizedCapacity(b);

        if (capA !== null && capB === null) return sortOrder === 'asc' ? 1 : -1;
        if (capA === null && capB !== null) return sortOrder === 'asc' ? -1 : 1;
        if (capA !== null && capB !== null && capA !== capB) {
          return sortOrder === 'asc' ? capA - capB : capB - capA;
        }
        return a.projectName.localeCompare(b.projectName);
      }
      // default / srNo: keep original dataset order
      return 0;
    });
  }, [filteredProjects, sortField, sortOrder]);

  const handleHeaderSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'capacity' ? 'desc' : 'asc');
    }
  };

  const currentCategoryIntro = CATEGORY_INTRO_CONFIG[activeTab];

  return (
    <section
      id="projects"
      aria-labelledby="our-projects-heading"
      className="ie-section bg-[#F5F7FA] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Introduction */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="ie-kicker mb-2">{copy.Field_Execution_Track_Record_nbspnbsp}</p>
            <h2
              id="our-projects-heading"
              className="ie-heading-section text-[#0F2A56]"
            >
              {PROJECTS_SECTION_CONFIG.heading}
            </h2>
            <p className="mt-1.5 text-base font-semibold text-[#0F2A56]">
              {PROJECTS_SECTION_CONFIG.subtitle}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
              {PROJECTS_SECTION_CONFIG.introduction}
            </p>
            <div className="mt-3.5 w-16 h-1 bg-gradient-to-r from-[#F7931E] to-[#E8601C] rounded-full" />
          </div>

          {/* Quick Counter */}
          <div className="hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E2E8F0] self-start lg:self-auto shrink-0 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#0F2A56] text-[#F7931E] flex items-center justify-center font-bold text-sm">
              {PROJECTS_LIST.length}
            </div>
            <div className="text-xs">
              <p className="font-semibold text-[#0F2A56]">{copy.Verified_Projects}</p>
              <p className="text-[#526075]">{copy.Up_to_400_KV_Substation}</p>
            </div>
          </div>
        </div>

        {/* 1. Category Tabs Bar */}
        <div className="mb-8">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none"
            role="group"
            aria-label={copy.Filter_projects_by_category}
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const TabIcon = tab.icon;
              const count = categoryCounts[tab.id];

              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0 border ${
                    isActive
                      ? 'bg-[#0F2A56] text-white border-[#0F2A56] shadow-xs'
                      : 'bg-white text-[#334155] hover:text-[#0F2A56] hover:border-[#F7931E]/60 border-[#E2E8F0]'
                  }`}
                >
                  <TabIcon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#F7931E]' : 'text-[#526075]'
                    }`}
                  />
                  <span>{CATEGORY_INTRO_CONFIG[tab.id].tabLabel}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive
                        ? 'bg-[#F7931E] text-[#0F2A56]'
                        : 'bg-[#F5F7FA] text-[#526075]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Main Category Introduction */}
        <div className="ie-card p-6 sm:p-7 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Representative photo */}
            <div className="lg:col-span-6 w-full">
              <div className="relative rounded-xl overflow-hidden aspect-16/10 border border-[#E2E8F0] shadow-xs bg-[#0F2A56] group">
                <img
                  src={currentCategoryIntro.image}
                  alt={currentCategoryIntro.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A56]/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0F2A56]/90 backdrop-blur-xs font-semibold text-[11px] border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-[#F7931E]" />
                    <span>{currentCategoryIntro.tabLabel}</span>
                  </span>
                  <span className="text-[11px] text-slate-100 font-medium hidden sm:inline">
                    {categoryCounts[activeTab]} {copy.Verified_Records}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Category Title, Heading, Description & Highlights */}
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#EFF4FA] text-[#0F2A56] font-semibold text-xs uppercase tracking-wider border border-[#CBD5E1]">
                  <span>{copy.Category_Overview}</span>
                </span>
                <span className="text-xs text-[#526075] font-medium">
                  • {categoryCounts[activeTab]} {copy.Projects_Listed}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0F2A56] tracking-tight leading-snug">
                {currentCategoryIntro.heading}
              </h3>

              <p className="text-sm text-[#334155] leading-relaxed font-normal">
                {currentCategoryIntro.description}
              </p>

              {/* Verified Category Highlights */}
              <div className="pt-1.5">
                <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-2">{copy.Verified_Technical_Highlights}</h4>
                <ul className="space-y-1.5">
                  {currentCategoryIntro.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] leading-normal">
                      <CheckCircle2 className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Project List Section */}
        <div className="space-y-4">
          {/* Section Heading, Count & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2.5 border-b border-[#E2E8F0]">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg sm:text-xl font-bold text-[#0F2A56]">{copy.Project_List}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F7931E] text-[#0F2A56] text-xs font-bold shadow-2xs">
                  {sortedProjects.length} {sortedProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#526075] mt-1">{copy.Showing} {sortedProjects.length} {copy.verified}{' '}
                {activeTab === 'all' ? 'electrical' : currentCategoryIntro.tabLabel.toLowerCase()}{' '}{copy.assignments}</p>
            </div>

            {/* Search and Sort Tool Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              {/* Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  aria-label={copy.Search_project_location_capacity} placeholder={copy.Search_project_location_capacity}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="ie-input pl-9 pr-8 text-xs sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#526075] hover:text-[#0F2A56] text-xs p-1 cursor-pointer"
                    aria-label={copy.Clear_search}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Order Selector */}
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="project-sort-select" className="text-xs font-medium text-[#526075] whitespace-nowrap">{copy.Sort}</label>
                <select
                  id="project-sort-select"
                  value={`${sortField}-${sortOrder}`}
                  onChange={(e) => {
                    const [f, o] = e.target.value.split('-') as [SortField, SortOrder];
                    setSortField(f);
                    setSortOrder(o);
                  }}
                  className="text-xs font-semibold bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-[#0F2A56] focus:outline-none focus:border-[#0F2A56]"
                >
                  <option value="capacity-desc">{copy.Capacity_High_to_Low}</option>
                  <option value="capacity-asc">{copy.Capacity_Low_to_High}</option>
                  <option value="name-asc">{copy.Project_Name_A_to_Z}</option>
                  <option value="name-desc">{copy.Project_Name_Z_to_A}</option>
                  <option value="location-asc">{copy.Location_A_to_Z}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table Container (Horizontal Scrollable on Mobile) */}
          <div className="ie-card overflow-hidden">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="ie-table-head">
                    <th scope="col" className="py-3 px-3.5 w-16 text-center">{copy.Sr_No}</th>
                    <th
                      scope="col"
                      className="py-3 px-3.5 cursor-pointer hover:bg-[#163B75] transition-colors select-none"
                      onClick={() => handleHeaderSort('name')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>{copy.Project_Name}</span>
                        {sortField === 'name' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#F7931E]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#F7931E]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3.5 cursor-pointer hover:bg-[#163B75] transition-colors select-none"
                      onClick={() => handleHeaderSort('location')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>{copy.Location}</span>
                        {sortField === 'location' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#F7931E]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#F7931E]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3.5 cursor-pointer hover:bg-[#163B75] transition-colors select-none"
                      onClick={() => handleHeaderSort('capacity')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>{copy.Capacity_Voltage}</span>
                        {sortField === 'capacity' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#F7931E]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#F7931E]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th scope="col" className="py-3 px-3.5 max-w-xs">{copy.Scope_of_Work}</th>
                    <th scope="col" className="py-3 px-3.5 w-28 text-center">{copy.View}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                  {sortedProjects.length > 0 ? (
                    sortedProjects.map((project, index) => {
                      const srNumber = String(index + 1).padStart(2, '0');

                      return (
                        <tr
                          key={project.id}
                          className="hover:bg-[#F5F7FA] transition-colors group"
                        >
                          {/* Sr. No. */}
                          <td className="py-3 px-3.5 text-center font-mono font-semibold text-[#526075]">
                            {srNumber}
                          </td>

                          {/* Project Name */}
                          <td className="py-3 px-3.5 font-semibold text-[#0F2A56] transition-colors">
                            <div className="space-y-0.5">
                              <span className="block">{project.projectName}</span>
                              {project.associatedCompany && (
                                <span className="inline-block text-[11px] font-normal text-[#526075]">{copy.Assoc} {project.associatedCompany}
                                </span>
                              )}
                              {project.client && (
                                <span className="inline-block text-[11px] font-normal text-[#0F2A56]">{copy.Client} {project.client}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Location */}
                          <td className="py-3 px-3.5 text-[#334155] whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#B44B10] shrink-0" />
                              <span>{project.location}</span>
                            </div>
                          </td>

                          {/* Capacity / Voltage */}
                          <td className="py-3 px-3.5 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EFF4FA] text-[#0F2A56] text-xs font-semibold border border-[#CBD5E1]">
                              <Zap className="w-3 h-3 text-[#B44B10] shrink-0" />
                              <span>{project.capacityOrVoltage}</span>
                            </span>
                          </td>

                          {/* Scope of Work */}
                          <td className="py-3 px-3.5 text-[#334155] max-w-xs text-xs leading-relaxed">
                            <span className="line-clamp-2" title={project.scopeOfWork}>
                              {project.scopeOfWork}
                            </span>
                          </td>

                          {/* View Link / Button */}
                          <td className="py-3 px-3.5 text-center whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F2A56] hover:bg-[#F7931E] bg-[#EFF4FA] transition-colors cursor-pointer border border-[#CBD5E1] hover:border-[#F7931E] shadow-2xs"
                            >
                              <span>{copy.View_Details}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-10 px-4 text-center text-[#526075]">
                        <div className="max-w-sm mx-auto space-y-2">
                          <Info className="w-7 h-7 text-[#526075] mx-auto" />
                          <p className="font-semibold text-[#0F2A56]">{copy.No_projects_found}</p>
                          <p className="text-xs text-[#526075]">{copy.No_records_match_your_search}{searchQuery}{copy.Try_clearing_the_search}</p>
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="mt-2 px-3 py-1.5 text-xs ie-btn-secondary cursor-pointer"
                          >{copy.Clear_Search}</button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer Summary */}
            <div className="py-2.5 px-3.5 bg-[#F5F7FA] border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between text-xs text-[#526075] gap-2">
              <span className="font-medium">{copy.Showing} {sortedProjects.length} {copy.of} {PROJECTS_LIST.length} {copy.total_verified_projects}</span>
              <span className="text-[#526075]">{copy.Click_View_Details_to_view}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Project Scope Detail Modal */}
      {selectedProject && (
        <Modal label={copy.Project_details} onClose={() => setSelectedProject(null)}>
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E2E8F0] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 ie-dark-banner relative border-b border-[#1C3D75]">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label={copy.Close_project_details}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1.5 pr-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/10 text-[#F7931E] text-xs font-semibold uppercase tracking-wider border border-white/15">
                  {selectedProject.categoryLabel}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-lg font-bold text-white leading-tight"
                >
                  {selectedProject.projectName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F7931E] shrink-0" />
                  <span>{selectedProject.location}</span>
                </p>
              </div>
            </div>

            {/* Modal Body: Verified Specifications */}
            <div className="p-5 space-y-4">
              {/* Technical Parameters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#F5F7FA] rounded-lg border border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[#526075] block text-[11px] font-medium">{copy.Capacity_Voltage}</span>
                  <span className="text-sm font-semibold text-[#0F2A56]">
                    {selectedProject.capacityOrVoltage}
                  </span>
                </div>

                <div>
                  <span className="text-[#526075] block text-[11px] font-medium">{copy.Location}</span>
                  <span className="text-sm font-semibold text-[#0F2A56]">
                    {selectedProject.location}
                  </span>
                </div>

                <div>
                  <span className="text-[#526075] block text-[11px] font-medium">{copy.Capacity_MW_MVA}</span>
                  <span className="text-sm font-semibold text-[#334155]">
                    {selectedProject.capacity || 'Not specified'}
                  </span>
                </div>

                <div>
                  <span className="text-[#526075] block text-[11px] font-medium">{copy.Voltage_Rating}</span>
                  <span className="text-sm font-semibold text-[#334155]">
                    {selectedProject.voltageLevel || 'Not specified'}
                  </span>
                </div>

                {/* Client / Associated Contractor */}
                <div className="sm:col-span-2 pt-2 border-t border-[#E2E8F0]">
                  <span className="text-[#526075] block text-[11px] font-medium">{copy.Client_Associated_Contractor}</span>
                  <span className="text-sm font-semibold text-[#0F2A56]">
                    {selectedProject.client ? (
                      <span>{copy.Client} {selectedProject.client}</span>
                    ) : selectedProject.associatedCompany ? (
                      <span>{copy.Associated_Firm} {selectedProject.associatedCompany}</span>
                    ) : (
                      <span className="text-[#526075] font-normal">{copy.Details_will_be_updated_soon}</span>
                    )}
                  </span>
                </div>
              </div>

              {/* Scope of Work */}
              <div>
                <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Scope_of_Work}</h4>
                <div className="p-3.5 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-xs sm:text-sm text-[#334155] leading-relaxed">
                  {selectedProject.scopeOfWork}
                </div>
              </div>

              {/* Additional Verified Information */}
              {selectedProject.availableDetails && (
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Technical_Verification_Details}</h4>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    {selectedProject.availableDetails}
                  </p>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2.5 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs sm:text-sm ie-btn-secondary cursor-pointer"
                >{copy.Close}</button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.projectName;
                    setSelectedProject(null);
                    onEnquireSimilarProject(`Project Testing: ${title}`);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm ie-btn-primary whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <span>{copy.Enquire_For_This_Scope}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
