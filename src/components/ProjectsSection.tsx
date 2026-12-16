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
  Calendar,
} from 'lucide-react';
import {
  PROJECTS_LIST,
  PROJECTS_SECTION_CONFIG,
  CATEGORY_INTRO_CONFIG,
  ProjectItem,
  PublicProjectCategoryTab,
  getNormalizedCapacity,
} from '../data/companyData';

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
  const [activeTab, setActiveTab] = useState<PublicProjectCategoryTab>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<SortField>('capacity');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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
  }, []);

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
  }, [activeTab, searchQuery]);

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
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Introduction */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0D9488] tracking-wider uppercase mb-2.5">
              Field Execution Track Record &nbsp;·&nbsp; Power Infrastructure
            </p>
            <h2
              id="our-projects-heading"
              className="text-3xl sm:text-4xl font-bold text-[#234075] tracking-tight"
            >
              {PROJECTS_SECTION_CONFIG.heading}
            </h2>
            <p className="mt-2.5 text-lg sm:text-xl font-semibold text-[#0F172A]">
              {PROJECTS_SECTION_CONFIG.subtitle}
            </p>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {PROJECTS_SECTION_CONFIG.introduction}
            </p>
            <div className="mt-4 w-20 h-1 bg-gradient-to-r from-[#234075] via-[#0D9488] to-[#EA5B25] rounded-full" />
          </div>

          {/* Quick Counter */}
          <div className="hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 self-start lg:self-auto shrink-0 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#234075]/10 text-[#234075] flex items-center justify-center font-bold text-sm">
              {PROJECTS_LIST.length}
            </div>
            <div className="text-xs">
              <p className="font-bold text-[#0F172A]">Verified Projects</p>
              <p className="text-slate-500">Up to 400 KV Substation &amp; 250 MW</p>
            </div>
          </div>
        </div>

        {/* 1. Category Tabs Bar (6 Functional Tabs) */}
        <div className="mb-8">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const TabIcon = tab.icon;
              const count = categoryCounts[tab.id];

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 border ${
                    isActive
                      ? 'bg-[#234075] text-white border-[#234075] shadow-sm'
                      : 'bg-white text-slate-700 hover:text-[#234075] hover:bg-slate-50 border-slate-200/90'
                  }`}
                >
                  <TabIcon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#2DD4BF]' : 'text-slate-500'
                    }`}
                  />
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Main Category Introduction — Two Columns with EXACTLY ONE Representative Photograph */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 mb-12 shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: EXACTLY ONE representative high-quality image */}
            <div className="lg:col-span-6 w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-16/10 border border-slate-200/80 shadow-xs bg-slate-900 group">
                <img
                  src={currentCategoryIntro.image}
                  alt={currentCategoryIntro.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#234075]/90 backdrop-blur-xs font-semibold text-[11px] border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                    <span>{currentCategoryIntro.tabLabel}</span>
                  </span>
                  <span className="text-[11px] text-slate-200 font-medium hidden sm:inline">
                    {categoryCounts[activeTab]} Verified Records
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Category Title, Heading, Description & Highlights */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-50 text-[#0D9488] font-bold text-xs uppercase tracking-wider border border-teal-100">
                  <span>Category Overview</span>
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  • {categoryCounts[activeTab]} Projects Listed
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-tight">
                {currentCategoryIntro.heading}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {currentCategoryIntro.description}
              </p>

              {/* Verified Category Highlights */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-[#234075] uppercase tracking-wider mb-2.5">
                  Verified Technical Highlights
                </h4>
                <ul className="space-y-2">
                  {currentCategoryIntro.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-normal">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Project List Section */}
        <div className="space-y-6">
          {/* Section Heading, Count & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#234075]">
                  Project List
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#234075] text-white text-xs font-bold shadow-2xs">
                  {sortedProjects.length} {sortedProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Showing {sortedProjects.length} verified{' '}
                {activeTab === 'all' ? 'electrical' : currentCategoryIntro.tabLabel.toLowerCase()}{' '}
                assignments.
              </p>
            </div>

            {/* Search and Sort Tool Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              {/* Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search project, location, capacity..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#234075] focus:ring-1 focus:ring-[#234075] transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs p-1"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Order Selector */}
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="project-sort-select" className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  Sort:
                </label>
                <select
                  id="project-sort-select"
                  value={`${sortField}-${sortOrder}`}
                  onChange={(e) => {
                    const [f, o] = e.target.value.split('-') as [SortField, SortOrder];
                    setSortField(f);
                    setSortOrder(o);
                  }}
                  className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-[#234075] focus:outline-none focus:border-[#234075]"
                >
                  <option value="capacity-desc">Capacity (High to Low)</option>
                  <option value="capacity-asc">Capacity (Low to High)</option>
                  <option value="name-asc">Project Name (A to Z)</option>
                  <option value="name-desc">Project Name (Z to A)</option>
                  <option value="location-asc">Location (A to Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table Container (Horizontal Scrollable on Mobile) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#234075] text-white text-xs font-bold uppercase tracking-wider">
                    <th scope="col" className="py-3.5 px-4 w-16 text-center">
                      Sr. No.
                    </th>
                    <th
                      scope="col"
                      className="py-3.5 px-4 cursor-pointer hover:bg-[#1a315b] transition-colors select-none"
                      onClick={() => handleHeaderSort('name')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Project Name</span>
                        {sortField === 'name' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="py-3.5 px-4 cursor-pointer hover:bg-[#1a315b] transition-colors select-none"
                      onClick={() => handleHeaderSort('location')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Location</span>
                        {sortField === 'location' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="py-3.5 px-4 cursor-pointer hover:bg-[#1a315b] transition-colors select-none"
                      onClick={() => handleHeaderSort('capacity')}
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Capacity / Voltage</span>
                        {sortField === 'capacity' ? (
                          sortOrder === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 text-white/50" />
                        )}
                      </div>
                    </th>
                    <th scope="col" className="py-3.5 px-4 max-w-xs">
                      Scope of Work
                    </th>
                    <th scope="col" className="py-3.5 px-4 w-28 text-center">
                      View
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {sortedProjects.length > 0 ? (
                    sortedProjects.map((project, index) => {
                      const srNumber = String(index + 1).padStart(2, '0');

                      return (
                        <tr
                          key={project.id}
                          className="hover:bg-slate-50/90 transition-colors group"
                        >
                          {/* Sr. No. */}
                          <td className="py-4 px-4 text-center font-mono font-semibold text-slate-500">
                            {srNumber}
                          </td>

                          {/* Project Name */}
                          <td className="py-4 px-4 font-semibold text-[#0F172A] group-hover:text-[#234075] transition-colors">
                            <div className="space-y-1">
                              <span className="block">{project.projectName}</span>
                              {project.associatedCompany && (
                                <span className="inline-block text-[11px] font-normal text-slate-500">
                                  Assoc: {project.associatedCompany}
                                </span>
                              )}
                              {project.client && (
                                <span className="inline-block text-[11px] font-normal text-[#0D9488]">
                                  Client: {project.client}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Location */}
                          <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#EA5B25] shrink-0" />
                              <span>{project.location}</span>
                            </div>
                          </td>

                          {/* Capacity / Voltage */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-[#234075] text-xs font-bold border border-slate-200">
                              <Zap className="w-3 h-3 text-[#EA5B25] shrink-0" />
                              <span>{project.capacityOrVoltage}</span>
                            </span>
                          </td>

                          {/* Scope of Work */}
                          <td className="py-4 px-4 text-slate-600 max-w-xs text-xs leading-relaxed">
                            <span className="line-clamp-2" title={project.scopeOfWork}>
                              {project.scopeOfWork}
                            </span>
                          </td>

                          {/* View Link / Button */}
                          <td className="py-4 px-4 text-center whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#234075] hover:text-white bg-blue-50 hover:bg-[#234075] transition-colors cursor-pointer border border-blue-200/80 shadow-2xs"
                            >
                              <span>View Details</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-12 px-4 text-center text-slate-500">
                        <div className="max-w-sm mx-auto space-y-2">
                          <Info className="w-8 h-8 text-slate-400 mx-auto" />
                          <p className="font-semibold text-slate-700">No projects found</p>
                          <p className="text-xs text-slate-500">
                            No records match your search criteria "{searchQuery}". Try clearing the search.
                          </p>
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="mt-2 px-3 py-1.5 text-xs font-semibold text-[#234075] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                          >
                            Clear Search
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer Summary */}
            <div className="py-3 px-4 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
              <span className="font-medium">
                Showing {sortedProjects.length} of {PROJECTS_LIST.length} total verified projects
              </span>
              <span className="text-slate-400">
                Click "View Details" to view verified scope &amp; specifications
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Project Scope Detail Modal (Verified Details Only — No False Information) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-[#0B1528] to-[#234075] text-white relative">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 pr-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider border border-white/20">
                  {selectedProject.categoryLabel}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white leading-tight"
                >
                  {selectedProject.projectName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EA5B25] shrink-0" />
                  <span>{selectedProject.location}</span>
                </p>
              </div>
            </div>

            {/* Modal Body: Verified Specifications */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Technical Parameters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-500 block text-[11px] font-medium">Capacity / Voltage</span>
                  <span className="text-sm font-bold text-[#234075]">
                    {selectedProject.capacityOrVoltage}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[11px] font-medium">Location</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {selectedProject.location}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[11px] font-medium">Capacity (MW / MVA)</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {selectedProject.capacity || 'Not specified'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[11px] font-medium">Voltage Rating</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {selectedProject.voltageLevel || 'Not specified'}
                  </span>
                </div>

                {/* Client / Associated Contractor */}
                <div className="sm:col-span-2 pt-2 border-t border-slate-200/70">
                  <span className="text-slate-500 block text-[11px] font-medium">
                    Client / Associated Contractor
                  </span>
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {selectedProject.client ? (
                      <span>Client: {selectedProject.client}</span>
                    ) : selectedProject.associatedCompany ? (
                      <span>Associated Firm: {selectedProject.associatedCompany}</span>
                    ) : (
                      <span className="text-slate-400 font-normal">
                        Details will be updated soon
                      </span>
                    )}
                  </span>
                </div>
              </div>

              {/* Scope of Work */}
              <div>
                <h4 className="text-xs font-bold text-[#234075] uppercase tracking-wider mb-2">
                  Scope of Work
                </h4>
                <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedProject.scopeOfWork}
                </div>
              </div>

              {/* Additional Verified Information */}
              {selectedProject.availableDetails && (
                <div>
                  <h4 className="text-xs font-bold text-[#234075] uppercase tracking-wider mb-2">
                    Technical Verification Details
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedProject.availableDetails}
                  </p>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.projectName;
                    setSelectedProject(null);
                    onEnquireSimilarProject(`Project Testing: ${title}`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <span>Enquire For This Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
