export type ServiceCategoryKey =
  | 'transformer'
  | 'protection'
  | 'switchgear'
  | 'advanced'
  | 'solar';

export interface ServiceItem {
  imageUrl: string;
  imageAlt: string;
  id: string;
  number: string;
  title: string;
  category: ServiceCategoryKey;
  categoryLabel: string;
  iconName: string;
  shortDescription: string;
  importance: string;
  detailedOverview: string;
  keyActivities: string[];
}

export interface EquipmentItem {
  group: string;
  id: string;
  number: string;
  name: string;
  fullForm?: string;
  manufacturer: string;
  category: string;
  shortPurpose: string;
  detailedUsage: string;
  applications: string[];
  supportedTests: string[];
  technicalNotes: string;
  imageUrl: string;
  imageAlt: string;
  verificationNote?: string;
  diagramType: 'cpc100' | 'ct-analyzer' | 'ir-tester' | 'earth-tester' | 'multimeter' | 'clamp-meter' | 'relay-kit' | 'breaker-tester';
}

export type ProjectCategoryKey = 'solar' | 'substation' | 'msedcl' | 'railway' | 'sugar-cogen' | 'sugar';

export type PublicProjectCategoryTab = 'all' | 'solar' | 'substation' | 'msedcl' | 'railway' | 'sugar-cogen';

export interface ProjectItem {
  id: string;
  projectName: string;
  category: ProjectCategoryKey;
  categoryLabel: string;
  filterCategories: PublicProjectCategoryTab[];
  location: string;
  capacity?: string;
  capacityMw?: number;
  voltageLevel?: string;
  capacityOrVoltage: string;
  client?: string;
  associatedCompany?: string;
  services?: string;
  scopeOfWork: string;
  availableDetails?: string;
  imageUrl?: string;
  isEditablePlaceholder?: boolean;
  highlights?: string[];
}

export interface CategoryIntroData {
  id: PublicProjectCategoryTab;
  tabLabel: string;
  title: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface CareerOpening {
  id: string;
  position: string;
  experience: string;
  location: string;
  employmentType: string;
  shortDescription: string;
  keyResponsibilities: string[];
}

export interface ClientItem {
  id: string;
  name: string;
  subtitle?: string;
  sector: 'power-oem' | 'solar-renewable' | 'epc-infra' | 'industrial';
  sectorLabel: string;
  logoUrl?: string;
}

export function getNormalizedCapacity(project: ProjectItem): number | null {
  if (typeof project.capacityMw === 'number' && project.capacityMw > 0) {
    return project.capacityMw * 1_000;
  }

  if (project.capacity && typeof project.capacity === 'string') {
    const raw = project.capacity.trim();
    // Multiplier format: "2 × 10 MVA" or "1 × 5 MVA"
    const multMatch = raw.match(/(\d+)\s*[x×]\s*([\d.]+)\s*([a-zA-Z]+)?/i);
    if (multMatch) {
      const count = parseFloat(multMatch[1]);
      const val = parseFloat(multMatch[2]);
      const unit = (multMatch[3] || 'MVA').toUpperCase();
      const mult = unit === 'MVA' || unit === 'MW' ? 1_000 : 1;
      return count * val * mult;
    }
    // Slash delimited format: "23.5 / 18 / 6.5 MW" -> use highest rating for ordering
    const slashMatch = raw.match(/^([\d.]+)\s*\//);
    if (slashMatch) {
      return parseFloat(slashMatch[1]) * 1_000;
    }
    const match = raw.match(/^([\d.,]+)\s*([a-zA-Z]+)?/i);
    if (match) {
      const num = parseFloat(match[1].replace(/,/g, ''));
      const unit = (match[2] || 'MW').toUpperCase();
      if (!isNaN(num)) {
        switch (unit) {
          case 'GW':
            return num * 1_000_000;
          case 'MW':
          case 'MVA':
            return num * 1_000;
          case 'KW':
          case 'KVA':
            return num;
          default:
            return num * 1_000;
        }
      }
    }
  }

  return null;
}

export function sortProjectsByCapacity(projects: ProjectItem[]): ProjectItem[] {
  return [...projects].sort((a, b) => {
    const capA = getNormalizedCapacity(a);
    const capB = getNormalizedCapacity(b);

    if (capA !== null && capB === null) return -1;
    if (capA === null && capB !== null) return 1;

    if (capA !== null && capB !== null && capB !== capA) {
      return capB - capA;
    }

    return a.projectName.localeCompare(b.projectName);
  });
}

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  equipmentTested: string[];
  voltageLevels: string;
  featuredProjects?: string;
}
