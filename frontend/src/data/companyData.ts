/**
 * CENTRALIZED COMPANY CONFIGURATION & EDITABLE DATA
 * -------------------------------------------------
 * Update this single file to replace:
 * - Custom Logo image path (if overriding the built-in faithful vector RGB logo)
 * - Contact details (Phone, Email, WhatsApp, LinkedIn, Office Address, Google Maps Embed URL)
 * - Recruitment Jotform Application URL
 * - Equipment photographs & details
 * - Project showcase cards & photographs
 * - Career openings
 */

import homeHeroSubstationImg from '../assets/images/home_hero_substation_commissioning_1792663452657.jpg';
import transformerTestingFeatureImg from '../assets/images/transformer_testing_feature_1791359094285.jpg';
import testrano600Img from '../assets/images/testrano_600_exact_1792222859595.jpg';
import omicronCpTd12Img from '../assets/images/omicron_cp_td12_exact_1791803841886.jpg';
import meggerIrTesterImg from '../assets/images/megger_ir_tester_exact_1791439976431.jpg';
import omicronCmc310Img from '../assets/images/omicron_cmc_310_1791798652001.jpg';
import metraviEarthTesterImg from '../assets/images/metravi_earth_tester_exact_1791440161077.jpg';
import flukeMultimeterImg from '../assets/images/fluke_101_multimeter_exact_1791440568335.jpg';
import equipmentInsulationTesterImg from '../assets/images/equipment_insulation_tester_1791359135647.jpg';
import projectSwitchyardImg from '../assets/images/project_switchyard_commissioning_1791359154908.jpg';
import projectSolarPowerPlantImg from '../assets/images/solar_power_plant_project_1791870045666.jpg';
import projectSolarInverterBayImg from '../assets/images/solar_substation_inverter_bay_1791870081073.jpg';
import projectNagothane400KvImg from '../assets/images/nagothane_400kv_substation_1791881140737.jpg';
import heroSubstationTestingImg from '../assets/images/hero_substation_testing_1791359079021.jpg';
import substationPss220KvImg from '../assets/images/substation_pss_220kv_1791870045948.jpg';
import projectsHeroInfrastructureImg from '../assets/images/projects_hero_infrastructure_1792663775094.jpg';
import careersHeroTeamImg from '../assets/images/careers_hero_team_1792742277660.jpg';
import solarWindHybridImg from '../assets/images/solar_wind_hybrid_1792843747111.jpg';
import transmissionGridIndiaImg from '../assets/images/transmission_grid_india_1792395685133.jpg';
import railwayTractionSubstationImg from '../assets/images/railway_traction_substation_1792837681871.jpg';
import sugarCogenIndiaImg from '../assets/images/sugar_cogen_india_1792396152964.jpg';
import thermalPowerPlantImg from '../assets/images/thermal_power_plant_1792395479982.jpg';
import solarPowerIndiaImg from '../assets/images/solar_power_india_1792395900664.jpg';
import industryManufacturingImg from '../assets/images/industry_manufacturing_1792227958610.jpg';
import chemicalProcessIndiaImg from '../assets/images/chemical_process_india_1792396603576.jpg';
import liftIrrigationInfraImg from '../assets/images/lift_irrigation_infrastructure_1792562527322.jpg';
import epcContractorsSubstationImg from '../assets/images/epc_contractors_substation_1792562508627.jpg';

export type ServiceCategoryKey =
  | 'transformer'
  | 'protection'
  | 'switchgear'
  | 'advanced'
  | 'solar';

export interface ServiceItem {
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

export const SITE_CONFIG = {
  companyName: 'Isolative Electricals Private Limited',
  shortLegalName: 'ISOLATIVE ELECTRICALS PVT. LTD.',
  tagline: 'Isolating Problems, Delivering Solutions.',

  /**
   * LOGO CONFIGURATION:
   * Leave `customLogoUrl` empty ("") to use the built-in high-precision vector reproduction
   * of the uploaded Isolative Electricals RGB logo.
   * To replace with a custom image file later, set e.g. customLogoUrl: "/logo.png"
   */
  customLogoUrl: '',

  /**
   * RECRUITMENT APPLICATION URL (JOTFORM):
   * Paste your Jotform URL below (e.g. "https://form.jotform.com/your-form-id").
   * When set, clicking "APPLY NOW" will open the Jotform directly.
   * When empty, clicking "APPLY NOW" opens an interactive application drawer with instructions.
   */
  recruitmentJotformUrl: '',

  /**
   * CONTACT DETAILS & SOCIAL LINKS (Easy to update)
   */
  contact: {
    company: 'Isolative Electricals Private Limited',
    addressLines: [
      'Office No. 1, Taj Nandanvan Society,',
      'Shivajinagar Road,',
      'Near Shivaji Chowk,',
      'Khandala, Tal. Khandala,',
      'Dist. Satara, Maharashtra - 412802.',
    ],
    fullAddress:
      'Office No. 1, Taj Nandanvan Society, Shivajinagar Road, Near Shivaji Chowk, Khandala, Tal. Khandala, Dist. Satara, Maharashtra - 412802.',
    phonePrimary: '+91 97665 44040',
    phoneSecondary: '+91 96078 78210 / +91 75583 75152',
    emailPrimary: 'isolativeelectricals@gmail.com',
    emailSecondary: '',
    emailHr: 'hr.isolative@gmail.com',
    emails: [
      'isolativeelectricals@gmail.com',
      'hr.isolative@gmail.com',
    ],
    whatsappNumber: '919607878217',
    whatsappDisplay: '+91 96078 78217',
    linkedInUrl: 'https://www.linkedin.com/company/isolative-electricals',
    linkedInDisplay: 'linkedin.com/company/isolative-electricals',
    /**
     * Paste a Google Maps iframe embed URL here when ready to connect live map embed
     */
    googleMapsEmbedUrl: '',
  },

  /**
   * VISUAL ASSETS (Replace paths anytime with uploaded field photographs)
   */
  images: {
    heroSubstation: homeHeroSubstationImg,
    transformerFeature: transformerTestingFeatureImg,
    equipmentTestrano600: testrano600Img,
    equipmentCmc310: '/assets/aistudio/3_phase_relay.cmc_6cb18ead.jpeg',
    equipmentCpTd12: omicronCpTd12Img,
    equipmentMeggerDelta4110: '/assets/aistudio/megger_tan_delta_db2d1ebc.jpeg',
    equipmentCtAnalyzer: '/assets/aistudio/ct_analyzer_00bc4702.jpeg',
    equipmentMeggerFrax99: '/assets/aistudio/sfra_frax_e53ad686.jpeg',
    equipmentHipotSke5200: '/assets/aistudio/HI-POT_c30ed37c.jpeg',
    equipmentKneePointSke: '/assets/aistudio/knee_abee05bb.jpeg',
    equipmentScopeTrm104: '/assets/aistudio/TRM_8a407f0b.jpeg',
    equipmentDcrm: '/assets/aistudio/dcrmm_03728140.jpeg',
    equipmentMeggerIrTester: meggerIrTesterImg,
    equipmentOmicronCpc100: testrano600Img,
    equipmentEarthTester: metraviEarthTesterImg,
    equipmentMultimeter: flukeMultimeterImg,
    equipmentClampMeter: metraviEarthTesterImg,
    equipmentOmicron: omicronCmc310Img,
    equipmentInsulation: equipmentInsulationTesterImg,
    projectSwitchyard: projectSwitchyardImg,
    projectSolarCleanmax: projectSolarPowerPlantImg,
    projectSolarDhotri: projectSolarInverterBayImg,
    projectNagothane400Kv: projectNagothane400KvImg,
    projectSolarSsnnl: projectSolarInverterBayImg,
    projectSolarAvaada: projectSolarPowerPlantImg,
    projectPss80Mw: heroSubstationTestingImg,
    projectPss130Mw: projectSwitchyardImg,
    projectPss350Mw: substationPss220KvImg,
    projectsHeroInfrastructure: projectsHeroInfrastructureImg,
    careersHeroTeam: careersHeroTeamImg,
    equipmentTimingKit: '/assets/aistudio/timing_kit_e3135a0d.jpeg',
    equipmentCrmKit: '/assets/aistudio/CRM_d2fa59b0.jpeg',
    equipmentMetravi1501: '/assets/aistudio/ERt.jpeg',
    equipmentIsaRelay: '/assets/aistudio/3_isa_65b76d6e.jpeg',
    categoryAllProjects: projectsHeroInfrastructureImg,
    categorySolarProjects: solarWindHybridImg,
    categorySubstationProjects: substationPss220KvImg,
    categoryMsedclProjects: transmissionGridIndiaImg,
    categoryRailwayProjects: railwayTractionSubstationImg,
    categorySugarCogenProjects: sugarCogenIndiaImg,
    equipmentCmc500: '/assets/aistudio/images_8d408c94.jpeg',
  },
};

export const ABOUT_CONTENT = {
  heading: 'About Isolative Electricals',
  paragraphs: [
    'Isolative Electricals Private Limited is an electrical engineering company focused on testing, commissioning, diagnostics and maintenance of electrical power systems and equipment.',
    'Our approach combines professional engineering practices, systematic testing procedures, advanced test equipment and clear technical reporting to support reliable and safe electrical installations.',
  ],
  highlights: [
    {
      index: '01',
      title: 'Professional Engineering',
      description:
        'Methodical engineering execution grounded in applicable electrical standards, field quality plans, and disciplined site safety protocols.',
    },
    {
      index: '02',
      title: 'Advanced Testing',
      description:
        'Comprehensive condition assessment and pre-commissioning diagnostics using specialized field testing instruments for power and instrument assets.',
    },
    {
      index: '03',
      title: 'Reliable Solutions',
      description:
        'Structured technical documentation, actionable diagnostic observations, and responsive field support for industrial and utility electrical networks.',
    },
  ],
  extendedPillars: [
    {
      title: 'Our Vision',
      text: 'To provide dependable electrical engineering and diagnostic testing services using quality instruments, systematic methodologies, and a skilled technical workforce to meet customer expectations.',
    },
    {
      title: 'Our Mission',
      text: 'To achieve consistent customer satisfaction through technical precision, timely field response, adherence to applicable electrical codes, and transparent engineering reporting across every stage of testing and commissioning.',
    },
    {
      title: 'Safety & EHS Commitment',
      text: 'Striving for an incident-free workplace through strict adherence to electrical lockout/tagout procedures, mandatory Personal Protective Equipment (PPE), and site-specific risk assessments.',
    },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  // A. Transformer Testing
  {
    id: 'transformer-tan-delta',
    number: '01',
    title: 'Transformer Tan Delta / Dissipation Factor Testing',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'Waveform',
    shortDescription:
      'Evaluates dielectric aging, moisture ingress, and bushing insulation health to prevent catastrophic power transformer breakdown.',
    importance:
      'Identifies insulation contamination and degradation before dielectric failure occurs.',
    detailedOverview:
      'Capacitance and Dielectric Dissipation Factor (Tan Delta) testing performed on transformer windings, condenser bushings, and insulation systems up to 10 kV test levels.',
    keyActivities: [
      'Winding and bushing capacitance measurement',
      'Dielectric loss angle (Tan Delta) evaluation',
      'Comparison against factory baselines and IEEE/IEC limits',
      'Early detection of moisture ingress and insulation aging',
    ],
  },
  {
    id: 'transformer-winding-resistance',
    number: '02',
    title: 'Transformer Winding Resistance Measurement',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'WindingResistance',
    shortDescription:
      'Measures DC resistance across all windings and tap positions to detect loose connections, broken strands, and tap changer defects.',
    importance:
      'Detects internal winding damage, loose joints, and OLTC contact wear.',
    detailedOverview:
      'High-precision four-wire DC resistance measurement across all phases and tap changer positions to detect winding asymmetry and contact degradation.',
    keyActivities: [
      'Precision micro-ohm resistance measurement per phase',
      'On-Load Tap Changer (OLTC) dynamic transition checks',
      'Temperature-corrected resistance calculations',
      'Verification of winding balance and delta/star symmetry',
    ],
  },
  {
    id: 'transformer-ir-pi',
    number: '03',
    title: 'Transformer Insulation Resistance (IR) and PI Testing',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'Insulation',
    shortDescription:
      'Assesses bulk insulation dryness and dielectric condition under high DC voltage before energizing power and distribution transformers.',
    importance:
      'Confirms insulation dryness and safety prior to applying system voltage.',
    detailedOverview:
      'High-voltage DC insulation resistance testing at 5 kV and 10 kV levels, calculating Polarization Index (PI) and Dielectric Absorption Ratio (DAR) over timed intervals.',
    keyActivities: [
      'High-voltage DC Insulation Resistance (IR) measurement',
      'Polarization Index (PI) and DAR calculation (10 min / 1 min)',
      'HV to LV, HV to Earth, and LV to Earth isolation checks',
      'Pre-energization safety and moisture screening',
    ],
  },
  {
    id: 'transformer-turns-ratio',
    number: '04',
    title: 'Transformer Turns Ratio (TTR) Testing',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'TurnsRatio',
    shortDescription:
      'Verifies the exact turns ratio and phase displacement across every tap position to confirm proper voltage conversion and winding geometry.',
    importance:
      'Verifies turns ratio accuracy, tap changer stepping, and vector group alignment.',
    detailedOverview:
      'High-precision turns ratio measurement across all tap changer steps, confirming exact voltage ratio, phase angle displacement, and core excitation behavior.',
    keyActivities: [
      'Turns ratio verification across all tap changer steps',
      'Phase displacement and vector group verification',
      'Excitation current measurement per winding',
      'Detection of shorted turns and incorrect tapping',
    ],
  },
  {
    id: 'transformer-oil-testing',
    number: '05',
    title: 'Transformer Oil Electrical & Diagnostic Testing',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'OilTesting',
    shortDescription:
      'Evaluates dielectric breakdown voltage (BDV), moisture content, and chemical properties of transformer insulating oil to ensure cooling and insulation health.',
    importance:
      'Ensures insulating fluid maintains required dielectric strength and thermal cooling.',
    detailedOverview:
      'Comprehensive diagnostic testing on transformer mineral insulating oil samples to identify moisture contamination, thermal breakdown, and dielectric degradation.',
    keyActivities: [
      'Dielectric Breakdown Voltage (BDV) testing to IS/IEC standards',
      'Moisture content (PPM) and water titration assessment',
      'Dielectric Dissipation Factor (Tan Delta) of oil',
      'Interfacial tension and neutralization acidity value checks',
    ],
  },
  {
    id: 'transformer-testing-commissioning',
    number: '06',
    title: 'Transformer Testing and Commissioning',
    category: 'transformer',
    categoryLabel: 'Transformer Testing',
    iconName: 'Transformer',
    shortDescription:
      'Comprehensive pre-commissioning verification, magnetic balance, vector group, and auxiliary protection checks for safe substation transformer energization.',
    importance:
      'Validates complete transformer readiness for safe synchronization with the grid.',
    detailedOverview:
      'End-to-end site testing and commissioning protocols for utility and plant transformers, coordinating mechanical protection, auxiliary alarms, and electrical diagnostics.',
    keyActivities: [
      'Magnetic balance and excitation current checks',
      'Buchholz, PRV, OTI, and WTI alarm/trip contact checks',
      'Neutral grounding and earth continuity verification',
      'Formal commissioning protocols and energization handover',
    ],
  },

  // B. CT, PT & Protection Relay Testing
  {
    id: 'ct-ratio-polarity',
    number: '07',
    title: 'CT Ratio and Polarity Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'CurrentTransformer',
    shortDescription:
      'Verifies current transformation ratio accuracy and terminal polarity alignment to ensure protection relays and meters receive true current signals.',
    importance:
      'Prevents relay maloperation and ensures billing/metering precision.',
    detailedOverview:
      'Primary current injection and secondary measurement to confirm ratio accuracy, phase angle error, and terminal polarity (P1-P2 / S1-S2) for metering and protection cores.',
    keyActivities: [
      'Primary current injection ratio testing across all cores',
      'Flicker and electrical polarity verification',
      'Phase displacement check for directional protection',
      'Verification of secondary circuit grounding',
    ],
  },
  {
    id: 'ct-excitation-knee-point',
    number: '08',
    title: 'CT Excitation / Knee Point Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'Waveform',
    shortDescription:
      'Determines core saturation knee-point voltage and magnetizing current to guarantee that protection CTs do not saturate during heavy fault conditions.',
    importance:
      'Ensures protection CTs stay linear during high-current short circuits.',
    detailedOverview:
      'Secondary excitation voltage curve plotting to calculate knee-point voltage (Vk) and excitation current (Ie) conforming to Class PS / 5P / 10P protection criteria.',
    keyActivities: [
      'Excitation voltage vs current curve plotting',
      'Knee-point voltage (Vk) calculation per IEC/IS standards',
      'Magnetizing current verification at specified voltage',
      'Confirmation of core adequacy for differential protection',
    ],
  },
  {
    id: 'ct-winding-resistance',
    number: '09',
    title: 'CT Winding Resistance Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'WindingResistance',
    shortDescription:
      'Measures secondary winding resistance and circuit burden to confirm internal coil health, calculate thermal limits, and verify loop impedance.',
    importance:
      'Validates secondary winding integrity and total loop burden impedance.',
    detailedOverview:
      'Precision DC resistance measurement on all CT secondary taps and connected wiring loops, ensuring resistance is within design limits for high-speed protection stability.',
    keyActivities: [
      'Four-wire DC resistance measurement per secondary tap',
      'Total connected secondary loop burden evaluation',
      'Comparison across identical phases and cores',
      'Tightness check of all intermediate terminal connections',
    ],
  },
  {
    id: 'ct-analyzer-testing',
    number: '10',
    title: 'CT Analyzer Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'CTAnalyzer',
    shortDescription:
      'Performs rapid automated assessment of current transformers including ratio error, phase displacement, excitation curves, and secondary burden calculation.',
    importance:
      'Delivers automated high-accuracy multi-core characterization in minutes.',
    detailedOverview:
      'Advanced testing using OMICRON CT Analyzer instruments, delivering complete parameter determination (ratio, phase, excitation, resistance, ALF, and burden) in a single setup.',
    keyActivities: [
      'Automated ratio error and phase displacement measurement',
      'Knee point calculation and excitation curve generation',
      'Accuracy Limit Factor (ALF) and FS verification',
      'Immediate export of standardized compliance reports',
    ],
  },
  {
    id: 'protection-relay-testing',
    number: '11',
    title: 'Protection Relay Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'Relay',
    shortDescription:
      'Validates numerical, static, and electromechanical relays using precision secondary injection to ensure dependable fault detection, trip timing, and breaker coordination.',
    importance:
      'Guarantees that protection relays clear system faults at the exact right moment.',
    detailedOverview:
      'Secondary injection testing and timing calibration of protection relays across transformer, feeder, generator, and motor panels to confirm pickup thresholds and trip logic.',
    keyActivities: [
      'Current and voltage secondary injection calibration',
      'Pickup, drop-off, and operating time characteristic verification',
      'Tripping matrix and output contact functional checks',
      'Coordination curve validation against system studies',
    ],
  },
  {
    id: 'differential-ref-sef-relay',
    number: '12',
    title: 'Differential, REF, SEF & Overcurrent Relay Testing',
    category: 'protection',
    categoryLabel: 'CT, PT & Protection Relay Testing',
    iconName: 'ShieldCheck',
    shortDescription:
      'Verifies specialized transformer differential, restricted earth fault (REF), sensitive earth fault (SEF), and overcurrent protection schemes for selective fault isolation.',
    importance:
      'Protects multi-crore transformers from internal faults while remaining stable on through-faults.',
    detailedOverview:
      'Thorough verification of unit protection schemes, testing slope characteristics, harmonic restraint, high/low impedance REF stability, and directional overcurrent curves.',
    keyActivities: [
      'Biased differential pickup and dual-slope curve testing',
      '2nd and 5th harmonic restraint blocking verification',
      'Restricted Earth Fault (REF) stability and spill current checks',
      'Sensitive Earth Fault (SEF) and directional OC testing',
    ],
  },

  // C. Circuit Breaker & Switchgear Testing
  {
    id: 'circuit-breaker-timing',
    number: '13',
    title: 'Circuit Breaker Timing and Travel Analysis',
    category: 'switchgear',
    categoryLabel: 'Circuit Breaker & Switchgear Testing',
    iconName: 'Timing',
    shortDescription:
      'Measures closing, opening, and pole discrepancy timings along with contact velocity to ensure safe, rapid arc quenching during electrical interruptions.',
    importance:
      'Confirms rapid, synchronized contact separation to quench destructive electrical arcs.',
    detailedOverview:
      'Mechanical dynamic analysis of vacuum, SF6, and air circuit breakers, measuring Close (C), Open (O), and Close-Open (CO) timing, contact bounce, and travel velocity.',
    keyActivities: [
      'Close, Open, and Close-Open timing interval measurements',
      'Three-phase pole discrepancy and simultaneity analysis',
      'Contact velocity, stroke, and damping curve recording',
      'Trip and close coil current signature capture',
    ],
  },
  {
    id: 'contact-resistance-measurement',
    number: '14',
    title: 'Contact Resistance Measurement',
    category: 'switchgear',
    categoryLabel: 'Circuit Breaker & Switchgear Testing',
    iconName: 'ContactResistance',
    shortDescription:
      'Measures micro-ohm resistance across main breaker contacts under 100A+ DC current to detect contact erosion, misalignment, or overheating hazards.',
    importance:
      'Prevents severe terminal overheating and contact burning under continuous load.',
    detailedOverview:
      'Static Contact Resistance Measurement (CRM) using 100 A DC injection across circuit breaker poles, isolator blades, and busbar joints to verify low-resistance current paths.',
    keyActivities: [
      'High-current 100A DC micro-ohm resistance measurement',
      'Verification across all breaker poles against factory limits',
      'Isolator blade and earth switch contact resistance checks',
      'Early detection of contact erosion, oxidation, and misalignment',
    ],
  },
  {
    id: 'hipot-testing',
    number: '15',
    title: 'High-Voltage / Hi-Pot Testing',
    category: 'switchgear',
    categoryLabel: 'Circuit Breaker & Switchgear Testing',
    iconName: 'HiPot',
    shortDescription:
      'Applies elevated AC or DC test voltage to switchgear panels, busbars, and cables to verify dielectric withstand strength and insulation safety margins.',
    importance:
      'Proves insulation withstand capability before energizing high-voltage circuits.',
    detailedOverview:
      'Controlled over-voltage withstand testing on medium and high-voltage apparatus, monitoring leakage current to verify vacuum bottle integrity and panel dielectric clearance.',
    keyActivities: [
      'High-voltage AC/DC withstand dielectric testing',
      'Vacuum interrupter integrity checks (VIDAR / Hi-Pot)',
      'HT cable withstand and leakage current monitoring',
      'Phase-to-phase and phase-to-earth dielectric verification',
    ],
  },
  {
    id: 'switchgear-insulation-resistance',
    number: '16',
    title: 'Switchgear Insulation Resistance Testing',
    category: 'switchgear',
    categoryLabel: 'Circuit Breaker & Switchgear Testing',
    iconName: 'Insulation',
    shortDescription:
      'Tests phase-to-phase and phase-to-earth insulation resistance across switchgear panels, bus ducts, and vacuum interrupters before connecting power sources.',
    importance:
      'Confirms switchgear panels are free from moisture, foreign objects, and insulation breakdowns.',
    detailedOverview:
      'Systematic 2.5 kV and 5 kV DC insulation resistance testing across all switchgear busbars, disconnectors, instrument transformers, and auxiliary power circuits.',
    keyActivities: [
      'Busbar phase-to-phase and phase-to-ground IR testing',
      'Breaker open contact pole insulation verification',
      'Auxiliary control wiring and space heater IR checks',
      'Pre-energization safety sign-off',
    ],
  },
  {
    id: 'switchgear-testing-commissioning',
    number: '17',
    title: 'Switchgear Testing and Commissioning',
    category: 'switchgear',
    categoryLabel: 'Circuit Breaker & Switchgear Testing',
    iconName: 'CircuitBreaker',
    shortDescription:
      'Verifies mechanical interlocks, breaker racking, auxiliary control circuits, and protection schemes for indoor and outdoor medium-voltage switchgear boards.',
    importance:
      'Validates smooth mechanical operation, electrical interlocks, and protection trip loops.',
    detailedOverview:
      'Complete site commissioning protocols for 11 kV, 22 kV, 33 kV, and 66 kV indoor/outdoor switchgear boards, testing bus transfer schemes, spring charging, and interlocks.',
    keyActivities: [
      'Mechanical and electrical interlock testing (Castle key / electrical)',
      'Breaker service, test, and disconnect racking checks',
      'CT/PT secondary loop polarity and injection through switchgear',
      'Primary and secondary injection commissioning protocols',
    ],
  },

  // D. Advanced Testing Services
  {
    id: 'sfra-dfra-testing',
    number: '18',
    title: 'SFRA / DFRA Testing',
    category: 'advanced',
    categoryLabel: 'Advanced Testing Services',
    iconName: 'Frequency',
    shortDescription:
      'Sweep Frequency Response Analysis detects internal mechanical winding deformation, core displacement, or clamping looseness without opening the transformer tank.',
    importance:
      'Detects winding movement and core deformation caused by short-circuit faults or transportation.',
    detailedOverview:
      'Non-intrusive frequency signature diagnostics using Megger FRAX 99, comparing transfer functions across sub-bands to identify winding axial shifts, radial buckling, and core faults.',
    keyActivities: [
      'Sweep Frequency Response Analysis (SFRA) signature capture',
      'Comparison against factory baseline and sister phases',
      'Post-transportation and post-fault mechanical integrity checks',
      'Assessment of clamping structure and core grounding integrity',
    ],
  },
  {
    id: 'three-phase-relay-testing',
    number: '19',
    title: 'Three-Phase Relay Testing',
    category: 'advanced',
    categoryLabel: 'Advanced Testing Services',
    iconName: 'Relay',
    shortDescription:
      'Employs advanced OMICRON 3-phase injection test kits to evaluate complex directional, distance, power swing, and feeder protection schemes with high precision.',
    importance:
      'Simulates realistic multi-phase network faults to test complex numerical protection algorithms.',
    detailedOverview:
      'Automated secondary testing with OMICRON CMC 310 test systems, generating balanced and unbalanced three-phase currents and voltages to test complex numerical relays.',
    keyActivities: [
      'OMICRON CMC 310 calibrated 3-phase secondary injection',
      'Distance protection impedance zones (Zone 1, 2, 3) verification',
      'Directional overcurrent and power swing blocking checks',
      'Auto-reclosure and synchro-check functional validation',
    ],
  },
  {
    id: 'ct-pt-tan-delta-testing',
    number: '20',
    title: 'CT/PT Tan Delta Testing',
    category: 'advanced',
    categoryLabel: 'Advanced Testing Services',
    iconName: 'TanDelta',
    shortDescription:
      'Professional tan delta (dissipation factor) testing for Current Transformers (CTs) and Potential Transformers (PTs) to evaluate insulation condition, measure dielectric losses, and identify potential insulation deterioration.',
    importance:
      'Evaluates instrument transformer dielectric health and detects insulation moisture ingress before breakdown.',
    detailedOverview:
      'High-precision capacitance and dissipation factor (tan delta / tan δ) diagnostic testing on Current Transformers (CTs) and Potential Transformers (PTs) up to 10 kV test voltage, measuring dielectric losses across primary and secondary insulation barriers to ensure measurement accuracy, system reliability, and substation safety.',
    keyActivities: [
      'High-voltage 10 kV dielectric dissipation factor (Tan Delta / Tan δ) measurement',
      'Primary-to-secondary and primary-to-earth capacitance profiling',
      'Evaluation of primary insulation aging, degradation, and moisture ingress',
      'Standard benchmarking against IEC 61869 and IEEE C57.13 parameters',
    ],
  },
  {
    id: 'dcrm-testing',
    number: '21',
    title: 'DCRM Testing (Dynamic Contact Resistance Measurement)',
    category: 'advanced',
    categoryLabel: 'Advanced Testing Services',
    iconName: 'DCRM',
    shortDescription:
      'Dynamic Contact Resistance Measurement (DCRM) testing for circuit breakers to assess contact resistance during breaker operation, evaluate arcing contact condition, and identify potential contact wear or deterioration.',
    importance:
      'Provides a diagnostic signature of breaker main and arcing contact wear without disassembling interrupter chambers.',
    detailedOverview:
      'Dynamic Contact Resistance Measurement (DCRM) injects continuous high DC current during breaker opening and closing operations, recording transient resistance profiles alongside contact travel to accurately evaluate arcing contact wipe, erosion, and nozzle condition.',
    keyActivities: [
      'Dynamic contact resistance curve recording during breaker operation',
      'Arcing contact length, travel motion, and erosion analysis',
      'Assessment of contact wear and velocity characteristics in SF6 and vacuum breakers',
      'Predictive condition diagnostics without dismantling breaker poles',
    ],
  },

  // E. Solar Power Plant Testing & Commissioning
  {
    id: 'solar-electrical-testing',
    number: '22',
    title: 'Solar Power Plant Electrical Testing',
    category: 'solar',
    categoryLabel: 'Solar Power Plant Testing & Commissioning',
    iconName: 'Solar',
    shortDescription:
      'Comprehensive electrical testing across solar field infrastructure, including inverter duty transformers, 33 kV switchyards, pooling substations, and collection systems.',
    importance:
      'Verifies overall electrical integrity of utility-scale solar generation infrastructure.',
    detailedOverview:
      'Turnkey testing for utility-scale solar farms, covering inverter transformer bays, pooling switchyards, HT collection feeders, and interconnecting transmission bays.',
    keyActivities: [
      'Inverter duty transformer (IDT) electrical diagnostics',
      '33 kV solar collection switchgear testing and calibration',
      'Outdoor switchyard and pooling substation testing',
      'Grid synchronization readiness and protection verification',
    ],
  },
  {
    id: 'solar-transformer-switchgear',
    number: '23',
    title: 'Transformer, CT, PT & Breaker Testing at Solar Projects',
    category: 'solar',
    categoryLabel: 'Solar Power Plant Testing & Commissioning',
    iconName: 'Substation',
    shortDescription:
      'Field diagnostics and commissioning of inverter transformers, outdoor vacuum breakers, and metering CTs/PTs installed at utility-scale solar farms.',
    importance:
      'Ensures all primary switchyard components at solar sites meet grid interconnection criteria.',
    detailedOverview:
      'Systematic field testing for all primary apparatus at solar project pooling substations up to 220 kV, ensuring equipment meets DISCOM and TRANSCO technical requirements.',
    keyActivities: [
      'Inverter transformer ratio, winding resistance, and Tan Delta',
      '33 kV vacuum circuit breaker timing and contact resistance',
      'Metering CT/PT ratio, polarity, and accuracy validation',
      'Surge arrester and busbar pre-energization verification',
    ],
  },
  {
    id: 'solar-protection-relay',
    number: '24',
    title: 'Protection Relay Testing and Verification',
    category: 'solar',
    categoryLabel: 'Solar Power Plant Testing & Commissioning',
    iconName: 'ShieldCheck',
    shortDescription:
      'Calibrates reverse power, grid synchronization, anti-islanding, and feeder protection relays to satisfy state utility grid connection standards.',
    importance:
      'Mandatory for grid synchronization approval and safe interconnection with the grid.',
    detailedOverview:
      'Secondary injection and relay trip logic verification for solar pooling substations, ensuring proper operation of under/over voltage, frequency, reverse power, and differential relays.',
    keyActivities: [
      'Anti-islanding and reverse power relay calibration',
      'Under/over voltage and under/over frequency trip testing',
      'Feeder overcurrent and earth fault protection verification',
      'Coordination with state transmission utility (MSETCL, GETCO) settings',
    ],
  },
  {
    id: 'solar-pre-commissioning',
    number: '25',
    title: 'Electrical Equipment Pre-Commissioning',
    category: 'solar',
    categoryLabel: 'Solar Power Plant Testing & Commissioning',
    iconName: 'Commissioning',
    shortDescription:
      'Methodical pre-energization safety audits, statutory test protocols, and protection loop verification to ensure safe, flawless solar plant grid synchronization.',
    importance:
      'Ensures zero-defect electrical charging and statutory electrical inspectorate clearance.',
    detailedOverview:
      'Stage-by-stage pre-charging checks, control interlock testing, DC auxiliary supply verification, and preparation of documentation for Electrical Inspectorate (CEIG) approval.',
    keyActivities: [
      'Cold commissioning point-to-point wiring and interlock checks',
      'Trip circuit supervision and DC auxiliary battery testing',
      'CEIG compliance testing and protocol dossier preparation',
      'Controlled stage-wise charging and phase sequence confirmation',
    ],
  },
  {
    id: 'solar-testing-support',
    number: '26',
    title: 'Testing & Commissioning Support for Solar Power Projects',
    category: 'solar',
    categoryLabel: 'Solar Power Plant Testing & Commissioning',
    iconName: 'Solar',
    shortDescription:
      'Dedicated on-site testing engineering teams supporting solar EPC developers from initial equipment arrival through Commercial Operation Declaration (COD).',
    importance:
      'Provides turnkey technical expertise and equipment to fast-track project commissioning.',
    detailedOverview:
      'Experienced electrical engineers and calibrated test kits stationed on-site to handle all pre-commissioning, synchronization, hot testing, and trial run supervision.',
    keyActivities: [
      'On-site deployment of testing engineers and OMICRON/Megger kits',
      'Daily testing coordination with EPC project managers and developers',
      'Real-time troubleshooting of wiring, protection, and switchgear issues',
      'Commercial Operation Declaration (COD) technical documentation support',
    ],
  },
];

export const TRANSFORMER_SECTION_DATA = {
  heading: 'Specialized Transformer Testing & Diagnostics',
  subheading:
    'Structured electrical diagnostic testing tailored to power transformers and distribution transformers across manufacturing, pre-commissioning, and periodic maintenance lifecycles.',
  assetCategories: [
    {
      title: 'Power Transformer',
      scope: 'Substation, utility, and industrial step-up / step-down power transformers',
      description:
        'Detailed dielectric, electromagnetic, and mechanical integrity diagnostics for high-voltage substation and plant transformers.',
    },
    {
      title: 'Distribution Transformer',
      scope: 'Industrial facility, solar plant, and commercial distribution units',
      description:
        'Pre-commissioning verification and routine health checks to support uninterrupted facility power distribution.',
    },
    {
      title: 'Transformer Testing Equipment',
      scope: 'Multifunctional field analyzers and specialized diagnostic kits',
      description:
        'Deployed by trained testing engineers following systematic safety and connection procedures.',
    },
  ],
  diagnosticTests: [
    {
      name: 'Insulation Resistance',
      detail: 'Evaluates dielectric condition between windings and earth (IR, DAR, PI).',
    },
    {
      name: 'Winding Resistance',
      detail: 'Measures DC resistance across HV/LV windings and tap positions to detect contact or turn issues.',
    },
    {
      name: 'Transformer Turns Ratio',
      detail: 'Verifies voltage transformation ratio, tap changer accuracy, and vector group relationship.',
    },
    {
      name: 'Tan Delta / Dissipation Factor',
      detail: 'Assesses winding and condenser bushing insulation power factor and capacitance.',
    },
    {
      name: 'SFRA / DFRA',
      detail: 'Analyzes frequency response signatures to identify core or winding mechanical displacement.',
    },
    {
      name: 'Excitation Current',
      detail: 'Detects core ground faults, inter-turn shorts, or magnetic circuit anomalies.',
    },
    {
      name: 'Other Applicable Diagnostic Tests',
      detail: 'Includes magnetic balance, short-circuit impedance, OLTC dynamic checks, and insulating oil assessment as required.',
    },
  ],
  engineeringNote:
    'Testing scope and test combinations are selected based on specific transformer design, voltage class, installation stage, and client engineering requirements.',
};

export const CT_PT_SECTION_DATA = {
  heading: 'Instrument Transformer (CT / PT) Testing',
  subheading:
    'Accurate instrument transformers are essential for dependable protective relaying and revenue/operational metering. We perform methodical verification of both Current and Voltage Transformers.',
  instruments: [
    {
      code: 'CT',
      title: 'Current Transformer (CT)',
      summary:
        'Verifies that metering and protection cores accurately reproduce primary currents without premature saturation during fault conditions.',
      keyChecks: [
        'Current Ratio & Error Verification',
        'Polarity & Phase Displacement Check',
        'Excitation Characteristics & Knee-Point Voltage',
        'Secondary Winding Resistance Measurement',
        'Insulation Resistance & Tan Delta (where applicable)',
      ],
    },
    {
      code: 'PT / VT',
      title: 'Potential / Voltage Transformer (PT/VT)',
      summary:
        'Confirms accurate secondary voltage representation and dielectric integrity for synchronization, metering, and distance/voltage protection schemes.',
      keyChecks: [
        'Voltage Ratio & Accuracy Verification',
        'Polarity & Terminal Marking Verification',
        'Primary & Secondary Winding Resistance',
        'Insulation Resistance Assessment',
        'Protection & Metering Core Loop Verification',
      ],
    },
  ],
  testingParameters: [
    {
      parameter: 'Ratio',
      explanation:
        'Confirms that the primary-to-secondary transformation ratio matches nameplate tap configurations across metering and protection cores.',
    },
    {
      parameter: 'Polarity',
      explanation:
        'Verifies instantaneous current/voltage direction markings (P1-P2 / S1-S2) critical for differential and directional protection.',
    },
    {
      parameter: 'Winding Resistance',
      explanation:
        'Measures DC resistance of windings to detect loose internal connections, open turns, or abnormal contact resistance.',
    },
    {
      parameter: 'Excitation Characteristics',
      explanation:
        'Determines the knee-point voltage and magnetization curve to confirm CTs will not saturate prematurely under fault currents.',
    },
    {
      parameter: 'Insulation',
      explanation:
        'Evaluates dielectric separation between primary windings, secondary cores, and earth prior to energization.',
    },
    {
      parameter: 'Accuracy / Error',
      explanation:
        'Assesses ratio error and phase angle displacement across burden levels to verify compliance with designated accuracy classes.',
    },
    {
      parameter: 'Protection-Related Testing',
      explanation:
        'Includes secondary loop burden verification, core identification, and stability checks with connected protective relays.',
    },
  ],
};

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'omicron-testrano-600',
    number: '01',
    name: 'Testrano 600-Omicron',
    manufacturer: 'OMICRON',
    category: 'Transformer Testing Equipment',
    shortPurpose:
      'A three-phase transformer test system used for comprehensive electrical testing and condition assessment of power and distribution transformers.',
    detailedUsage:
      'A three-phase transformer test system used for comprehensive electrical testing and condition assessment of power and distribution transformers. Reduces wiring efforts during site commissioning and routine maintenance by performing multiple multi-phase electrical tests through a unified connection setup.',
    applications: [
      'Transformer turns ratio',
      'Winding resistance',
      'Excitation current',
      'Short-circuit impedance',
      'Other supported transformer diagnostic tests',
    ],
    supportedTests: [
      'Transformer Turns Ratio (TTR) and phase displacement verification',
      'Three-phase DC winding resistance and dynamic OLTC continuity checks',
      'Excitation current and short-circuit impedance / reactance assessment',
      'Demagnetization and vector group verification on power and distribution transformers',
    ],
    technicalNotes:
      'Refer to official OMICRON TESTRANO 600 documentation for test configuration details. All testing is executed in accordance with approved site safety and transformer test procedures.',
    imageUrl: SITE_CONFIG.images.equipmentTestrano600,
    imageAlt: 'OMICRON TESTRANO 600 Three-Phase Power Transformer Test System',
    diagramType: 'cpc100',
  },
  {
    id: 'omicron-cmc-310',
    number: '02',
    name: 'Relay Test Kit- Omicron CMC 310',
    manufacturer: 'OMICRON',
    category: 'Protection Relay Testing',
    shortPurpose:
      'A portable test set designed for basic three-phase testing of protection and measurement devices.',
    detailedUsage:
      'A portable test set designed for basic three-phase testing of protection and measurement devices. Deployed by our protection engineers during substation commissioning and periodic relay verification across numerical, static, and electromechanical relays.',
    applications: [
      'Protection relay testing',
      'Functional verification',
      'Testing of supported protection and measurement devices',
    ],
    supportedTests: [
      'Three-phase secondary injection current and voltage relay testing',
      'Pick-up, drop-off, and operating time characteristic verification',
      'Feeder, motor, transformer, and generator protection relay checks',
      'Functional verification of trip logic and measurement transducers',
    ],
    technicalNotes:
      'Refer to official OMICRON CMC 310 documentation for supported relay testing modes and accessories.',
    imageUrl: SITE_CONFIG.images.equipmentCmc310,
    imageAlt: 'OMICRON CMC 310 Three-Phase Protection Relay Test Kit',
    diagramType: 'relay-kit',
  },
  {
    id: 'omicron-cmc-500',
    number: '03',
    name: 'Relay Test Kit-Omicron CMC 500',
    manufacturer: 'OMICRON',
    category: 'Relay Testing Equipment',
    shortPurpose:
      'A high-performance relay test kit used for testing, commissioning, and verifying electrical protection relays and protection systems.',
    detailedUsage:
      'A high-performance relay test kit used for testing, commissioning, and verifying electrical protection relays and protection systems. Deployed across EHV/HV substations, generating stations, and industrial switchyards for high-precision multi-phase secondary injection, characteristic verification, and automated protection scheme testing.',
    applications: [
      'Protection relay testing & commissioning',
      'Overcurrent, distance & differential relay verification',
      'Protection system & trip scheme validation',
    ],
    supportedTests: [
      'High-precision multi-phase secondary current and voltage injection',
      'Pick-up, drop-off, and operating time characteristic verification',
      'Numerical, static, and electromechanical protection relay commissioning',
      'End-to-end substation protection scheme and binary I/O trip timing checks',
    ],
    technicalNotes:
      'Refer to official OMICRON CMC 500 documentation for supported protection relay testing configurations and test modules.',
    imageUrl: SITE_CONFIG.images.equipmentCmc500,
    imageAlt: 'Omicron CMC 500 Relay Test Kit',
    diagramType: 'relay-kit',
  },
  {
    id: 'isa-3-phase-relay-kit',
    number: '04',
    name: '3 Phase Relay Test Kit-ISA',
    fullForm: 'Three-Phase Secondary Injection Relay Test Set (DRTS Series)',
    manufacturer: 'ISA',
    category: 'Protection Relay Testing',
    shortPurpose:
      'A three-phase secondary injection testing system used for testing, commissioning, and verifying protection relays in substations and industrial electrical systems.',
    detailedUsage:
      'A three-phase secondary injection testing system used for testing, commissioning, and verifying protection relays in substations and industrial electrical systems. Features precision multi-DSP signal generation with independent three-phase current and voltage output channels, binary input/output trip timing measurement, and automated secondary injection test routines for electromechanical, static, and modern numerical protection relays.',
    applications: [
      'Overcurrent relay testing',
      'Earth Fault relay testing',
      'Relay operating time verification',
      'Protection relay commissioning',
    ],
    supportedTests: [
      'Three-phase secondary current and voltage injection testing',
      'Definite-time and inverse-time (IDMT) characteristic curve verification',
      'Relay pick-up, drop-off, operating time, and timing discrepancy testing',
      'Differential, distance, and directional protection scheme validation',
      'Substation trip scheme and circuit breaker trip circuit functional verification',
    ],
    technicalNotes:
      'High-accuracy ISA DRTS series three-phase secondary injection test system engineered for comprehensive commissioning and compliance verification across transmission and distribution protection relays.',
    imageUrl: SITE_CONFIG.images.equipmentIsaRelay,
    imageAlt: '3-Phase Relay Test Kit – ISA DRTS Series Secondary Injection Test Set',
    diagramType: 'relay-kit',
  },
  {
    id: 'omicron-cp-td12',
    number: '05',
    name: 'Tan Delta Test Kit – Omicron',
    manufacturer: 'OMICRON',
    category: 'Insulation Diagnostic Testing',
    shortPurpose:
      'A high-voltage test accessory used with compatible OMICRON systems for capacitance and dissipation factor (tan delta) measurements.',
    detailedUsage:
      'A high-voltage test accessory used with compatible OMICRON systems for capacitance and dissipation factor (tan delta) measurements. Used to evaluate dielectric insulation condition and moisture or aging trends in high-voltage power system assets.',
    applications: [
      'Transformer insulation assessment',
      'Bushings',
      'Current transformers',
      'Voltage transformers',
      'Other compatible electrical assets',
    ],
    supportedTests: [
      'Capacitance and dissipation factor (Tan Delta / power factor) measurement',
      'UST (Ungrounded Specimen Test) and GST (Grounded Specimen Test) configurations',
      'Condenser bushing C1 and C2 dielectric insulation assessment',
      'Transformer inter-winding and winding-to-earth dielectric evaluation',
    ],
    technicalNotes:
      'Operated in conjunction with compatible OMICRON master test systems as specified by OMICRON technical documentation.',
    imageUrl: SITE_CONFIG.images.equipmentCpTd12,
    imageAlt: 'OMICRON CP TD12 High-Voltage Capacitance and Tan Delta Test Kit',
    diagramType: 'cpc100',
  },
  {
    id: 'megger-delta-4110',
    number: '06',
    name: 'Tan Delta Test Kit – Megger',
    manufacturer: 'Megger',
    category: 'Insulation Diagnostic Testing',
    shortPurpose:
      'A high-voltage insulation power factor/tan delta test set used to evaluate the condition of electrical insulation.',
    detailedUsage:
      'A high-voltage insulation power factor/tan delta test set used to evaluate the condition of electrical insulation. Designed for diagnostic evaluation of high-voltage substation apparatus during commissioning and preventive maintenance.',
    applications: [
      'Power transformers',
      'Bushings',
      'Circuit breakers',
      'Cables',
      'Other supported high-voltage assets',
    ],
    supportedTests: [
      'High-voltage dielectric dissipation factor (Tan Delta) and power factor testing',
      'Capacitance and watt-loss measurement on HV insulation systems',
      'Excitation current measurement on transformer windings (where applicable)',
      'Bushing, instrument transformer, and breaker insulation condition assessment',
    ],
    technicalNotes:
      'Refer to official Megger DELTA4110 series documentation for test lead configurations and operating procedures.',
    imageUrl: SITE_CONFIG.images.equipmentMeggerDelta4110,
    imageAlt: 'Megger DELTA4110 High-Voltage Insulation Power Factor and Tan Delta Test Kit',
    diagramType: 'ir-tester',
  },
  {
    id: 'omicron-ct-analyzer',
    number: '07',
    name: 'CT Analyzer – Omicron',
    manufacturer: 'OMICRON',
    category: 'Current Transformer Testing',
    shortPurpose:
      'A specialized testing instrument used to assess current transformer performance and characteristics.',
    detailedUsage:
      'A specialized testing instrument used to assess current transformer performance and characteristics. Enables automated, on-site verification of metering and protection CTs in substations and switchyards.',
    applications: [
      'CT ratio',
      'Polarity',
      'Excitation characteristics',
      'Winding resistance',
      'Supported accuracy or error assessments',
    ],
    supportedTests: [
      'Automated CT current ratio and phase angle displacement measurement',
      'Excitation curve and knee-point voltage determination',
      'Secondary winding resistance and connected burden evaluation',
      'Polarity verification and core demagnetization',
    ],
    technicalNotes:
      'Refer to official OMICRON CT Analyzer documentation for supported standards and measurement methodologies.',
    imageUrl: SITE_CONFIG.images.equipmentCtAnalyzer,
    imageAlt: 'OMICRON CT Analyzer Current Transformer Testing Instrument',
    diagramType: 'ct-analyzer',
  },
  {
    id: 'megger-frax99',
    number: '08',
    name: 'SFRA Test Kit – Megger FRA X99',
    manufacturer: 'Megger',
    category: 'Transformer Diagnostic Testing',
    shortPurpose:
      'A sweep frequency response analyzer used to identify potential mechanical and electrical changes inside power transformers.',
    detailedUsage:
      'A sweep frequency response analyzer used to identify potential mechanical and electrical changes inside power transformers. Captures non-intrusive frequency response signatures for baseline comparison after transport, seismic events, or through-fault currents.',
    applications: [
      'Detection and assessment of possible winding deformation',
      'Winding displacement',
      'Core movement',
      'Comparative frequency-response analysis',
    ],
    supportedTests: [
      'Sweep Frequency Response Analysis (SFRA) across transformer windings',
      'Phase-to-phase, type-based, and baseline comparative signature analysis',
      'Post-transportation and pre-commissioning mechanical integrity verification',
      'Post-fault diagnostic assessment of core clamping and winding geometry',
    ],
    technicalNotes:
      'Refer to official Megger FRAX99 documentation for connection practices and comparative signature interpretation.',
    imageUrl: SITE_CONFIG.images.equipmentMeggerFrax99,
    imageAlt: 'Megger FRAX99 Sweep Frequency Response Analyzer SFRA Test Kit',
    diagramType: 'relay-kit',
  },
  {
    id: 'hi-pot-test-kit',
    number: '09',
    name: 'Hi-Pot Test Kit',
    manufacturer: 'S.K. Electronics',
    category: 'High-Voltage Withstand Testing',
    shortPurpose:
      'A high-voltage test system used to evaluate the dielectric withstand capability of electrical insulation.',
    detailedUsage:
      'A high-voltage test system used to evaluate the dielectric withstand capability of electrical insulation. Deployed by trained engineers with strict safety barricading and earthing precautions to verify dielectric strength.',
    applications: [
      'Insulation withstand testing of compatible electrical equipment',
      'Power cables dielectric withstand verification',
      'Switchgear and electrical components testing according to applicable procedures',
    ],
    supportedTests: [
      'High-voltage dielectric withstand (Hi-Pot) testing',
      'Leakage current monitoring during applied test voltage duration',
      'Pre-commissioning insulation integrity verification of switchgear, busbars, and cables',
    ],
    technicalNotes:
      'S.K. Electronics Power House 60 kV AC / 70 kV DC High-Voltage Withstand Test Kit in portable rugged transit case with smart control and emergency stop.',
    imageUrl: SITE_CONFIG.images.equipmentHipotSke5200,
    imageAlt: 'S.K. Electronics 60 kV AC / 70 kV DC High-Voltage Hi-Pot Test Kit',
    diagramType: 'ir-tester',
  },
  {
    id: 'scope-trm-104',
    number: '10',
    name: 'Winding Resistance Meter',
    manufacturer: 'Scope',
    category: 'Transformer Winding Testing',
    shortPurpose:
      'A winding resistance measurement instrument used to measure the DC resistance of transformer windings.',
    detailedUsage:
      'A winding resistance measurement instrument used to measure the DC resistance of transformer windings. Used across HV and LV transformer windings and tap-changer positions to evaluate conductor continuity and contact integrity.',
    applications: [
      'Winding resistance measurement',
      'Phase comparison',
      'Connection assessment',
      'Identification of possible winding or contact issues',
    ],
    supportedTests: [
      'DC winding resistance measurement of power and distribution transformers',
      'Tap-to-tap resistance measurement across OLTC and DETC positions',
      'Three-phase winding resistance balance and connection assessment',
    ],
    technicalNotes:
      'Manufactured by Scope (TRM 104). Update imageUrl in companyData.ts with actual company equipment photograph if required.',
    imageUrl: SITE_CONFIG.images.equipmentScopeTrm104,
    imageAlt: 'Scope TRM 104 Transformer Winding Resistance Meter',
    diagramType: 'ir-tester',
  },
  {
    id: 'ske-5200-knee-point',
    number: '11',
    name: 'Knee Point Voltage Test Kit',
    manufacturer: 'S.K. Electronics',
    category: 'Current Transformer Testing',
    shortPurpose:
      'A specialized test kit intended for CT knee-point or excitation-characteristic testing.',
    detailedUsage:
      'A specialized test kit intended for CT knee-point or excitation-characteristic testing. Used during switchyard and panel commissioning to verify excitation curves and saturation behavior of protection cores.',
    applications: [
      'CT excitation curve assessment',
      'Knee-point voltage verification where supported by the instrument',
      'Instrument transformer magnetizing current checks',
    ],
    supportedTests: [
      'Current Transformer (CT) knee-point voltage measurement',
      'Excitation current vs. applied voltage characteristic plotting',
      'Protection core verification prior to relay loop commissioning',
    ],
    technicalNotes:
      'S.K. Electronics Power House VKP Test Set (Model SKE-VKP) portable current transformer excitation and knee-point tester.',
    imageUrl: SITE_CONFIG.images.equipmentKneePointSke,
    imageAlt: 'S.K. Electronics SKE-VKP Current Transformer Knee Point Test Kit',
    diagramType: 'ct-analyzer',
  },
  {
    id: '5kv-10kv-insulation-tester',
    number: '12',
    name: '5 kV / 10 kV Insulation Resistance Tester',
    manufacturer: 'Megger / Sonel / Kyoritsu (Per Deployed Instrument)',
    category: 'Insulation Resistance Testing',
    shortPurpose:
      'A high-voltage insulation resistance tester used to evaluate insulation resistance in electrical equipment.',
    detailedUsage:
      'A high-voltage insulation resistance tester used to evaluate insulation resistance in electrical equipment. Our test fleet includes dedicated 5 kV and 10 kV insulation resistance testers deployed according to the rated voltage of the asset under test.',
    applications: [
      'Transformer insulation testing',
      'Cables',
      'Switchgear',
      'Motors',
      'Other compatible electrical assets',
    ],
    supportedTests: [
      'High-voltage DC Insulation Resistance (IR) measurement (5 kV / 10 kV per instrument rating)',
      'Dielectric Absorption Ratio (DAR) and Polarization Index (PI) assessment',
      'Pre-energization and periodic preventive insulation checks',
    ],
    technicalNotes:
      'Both 5 kV and 10 kV test capabilities are provided across our verified insulation testing instruments (such as Megger S1-1052/2 10 kV and 5 kV Megger/Sonel/Kyoritsu units). Update with the exact unit make/model as needed.',
    imageUrl: SITE_CONFIG.images.equipmentMeggerIrTester,
    imageAlt: '5 kV / 10 kV High-Voltage Insulation Resistance Tester Kit',
    diagramType: 'ir-tester',
  },
  {
    id: 'dcrm-test-kit',
    number: '13',
    name: 'DCRM Test Kit',
    fullForm: 'Dynamic Contact Resistance Measurement',
    manufacturer: 'Crest',
    category: 'Circuit Breaker Testing',
    shortPurpose:
      'Used to assess the condition of circuit breaker main contacts and arcing contacts by measuring contact resistance during circuit breaker operation.',
    detailedUsage:
      'Used to assess the condition of circuit breaker main contacts and arcing contacts by measuring contact resistance during circuit breaker operation. Enables dynamic resistance measurement during breaker operation, contact condition assessment, and identification of potential contact wear or degradation.',
    applications: [
      'High-voltage circuit breakers',
      'SF₆, vacuum, and other supported circuit breaker types',
      'Main contacts and arcing contacts assessment',
    ],
    supportedTests: [
      'Dynamic resistance measurement during breaker operation',
      'Contact condition assessment across breaker trip/close strokes',
      'Identification of potential contact wear or degradation',
    ],
    technicalNotes:
      'Full Form: Dynamic Contact Resistance Measurement (DCRM). Designed for diagnostic testing of high-voltage circuit breakers including SF₆, vacuum, and other types supported by the instrument.',
    imageUrl: SITE_CONFIG.images.equipmentDcrm,
    imageAlt: 'Crest DCRM Dynamic Contact Resistance Measurement Test Kit in heavy-duty transit cases',
    diagramType: 'breaker-tester',
  },
  {
    id: 'time-interval-meter',
    number: '14',
    name: 'Time Interval Meter',
    fullForm: 'Circuit Breaker Timing Test Kit',
    manufacturer: 'Scope / Crest / Megger',
    category: 'Circuit Breaker Testing',
    shortPurpose:
      'Used to measure operating time, opening time, closing time, and timing differences of circuit breakers during electrical testing.',
    detailedUsage:
      'Used to measure operating time, opening time, closing time, and timing differences of circuit breakers during electrical testing. Deployed during substation commissioning and maintenance testing to verify simultaneous contact operation, arc interruption performance, and pole discrepancy tolerances across all phases.',
    applications: [
      'Circuit breaker operating time measurement',
      'Opening time and closing time verification',
      'Pole discrepancy and contact timing synchronization',
      'Trip and close coil operation analysis',
    ],
    supportedTests: [
      'Circuit breaker Close (C), Open (O), and Close-Open (CO) timing intervals',
      'Three-phase pole discrepancy and simultaneity measurement',
      'Main and auxiliary contact timing differences',
      'Trip and close coil operating delay evaluation',
    ],
    technicalNotes:
      'Essential diagnostic kit for measuring contact timing synchronization, pole discrepancy, and operating delays on high-voltage circuit breakers in accordance with IEC 62271-100 standards.',
    imageUrl: SITE_CONFIG.images.equipmentTimingKit,
    imageAlt: 'Time Interval Meter Circuit Breaker Timing Test Kit in portable transit case',
    diagramType: 'breaker-tester',
  },
  {
    id: 'crm-contact-resistance-kit',
    number: '15',
    name: 'CRM Kit (Contact Resistance Measurement Kit)',
    fullForm: 'Contact Resistance Measurement Kit (Micro-Ohmmeter)',
    manufacturer: 'Scope / Crest / Megger',
    category: 'Circuit Breaker Testing',
    shortPurpose:
      'Used to measure the contact resistance of circuit breakers, isolators, and other electrical connections to assess contact condition and electrical integrity.',
    detailedUsage:
      'Used to measure the contact resistance of circuit breakers, isolators, and other electrical connections to assess contact condition and electrical integrity. Injects true DC current (100A+) to measure micro-ohm contact resistance, identifying contact erosion, improper alignment, and loose terminal joints before thermal runaway occurs.',
    applications: [
      'Circuit breaker main contacts (SF₆, vacuum, and air)',
      'Isolator blades and disconnect switch contact condition',
      'Busbar joints and bolted electrical connections',
      'Grounding switch and terminal connection integrity',
    ],
    supportedTests: [
      'High-current 100A/200A true DC micro-ohm contact resistance measurement',
      'Four-wire Kelvin method resistance verification',
      'Breaker pole contact wear and alignment evaluation',
      'Busbar joint and switchgear connection integrity assessment',
    ],
    technicalNotes:
      'High-precision micro-ohmmeter compliant with IEC and IS standards for static contact resistance measurement on extra-high-voltage switchgear and substation disconnectors.',
    imageUrl: SITE_CONFIG.images.equipmentCrmKit,
    imageAlt: 'CRM Kit Contact Resistance Measurement 100A Micro-Ohmmeter in rugged case',
    diagramType: 'breaker-tester',
  },
  {
    id: 'ert-metravi-1501',
    number: '16',
    name: 'ERT – Metravi 1501 Earth Resistance Tester',
    fullForm: 'Digital Earth Resistance & Soil Resistivity Tester',
    manufacturer: 'Metravi',
    category: 'Grounding & Earth Testing',
    shortPurpose:
      'An earth resistance testing instrument used to measure the resistance of earth electrodes and earthing systems to help verify the effectiveness of grounding installations.',
    detailedUsage:
      'An earth resistance testing instrument used to measure the resistance of earth electrodes and earthing systems to help verify the effectiveness of grounding installations. Employs precision 3-terminal and 4-terminal Wenner test methods with digital dual-display to accurately verify individual earth pit resistance, grounding grid integrity, and soil resistivity across substations, solar parks, and industrial installations.',
    applications: [
      'Earth Resistance Measurement',
      'Earth Electrode and Earth Pit Testing',
      'Industrial Plant and Substation Earthing Verification',
      'Electrical Installation Safety Testing',
      'Preventive Maintenance of Earthing Systems',
    ],
    supportedTests: [
      '3-terminal and 4-terminal earth electrode resistance measurement',
      'Earth pit and grounding grid continuity verification',
      'Soil resistivity measurement (Wenner 4-pin method)',
      'Earth voltage and electrical installation safety compliance checks',
    ],
    technicalNotes:
      'Digital earth resistance tester compliant with IS 3043 and IEEE 81 standards for grounding installation safety and periodic substation earthing maintenance.',
    imageUrl: SITE_CONFIG.images.equipmentMetravi1501,
    imageAlt: 'ERT – Metravi 1501 / 1502 Digital Earth Resistance Tester',
    diagramType: 'earth-tester',
  },
];

export const ADDITIONAL_EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'omicron-cpc-100',
    number: '12',
    name: 'OMICRON CPC 100',
    manufacturer: 'OMICRON',
    category: 'Multifunctional Primary Test System',
    shortPurpose:
      'Automated primary injection and multifunctional electrical testing for power transformers, CTs, VTs, switchgear, and grounding systems.',
    detailedUsage:
      'Used by our testing engineers for comprehensive multiparameter commissioning and diagnostic testing on substation assets with automated test plans and structured reporting.',
    applications: [
      'Power transformer ratio, winding resistance & excitation testing',
      'Current & Voltage Transformer primary injection checks',
      'Contact & winding resistance verification',
    ],
    supportedTests: [
      'Primary injection testing for CTs, VTs, and switchgear',
      'Transformer turns ratio and winding resistance verification',
    ],
    technicalNotes: 'Refer to official OMICRON CPC 100 documentation for supported test cards.',
    imageUrl: SITE_CONFIG.images.equipmentOmicronCpc100,
    imageAlt: 'OMICRON CPC 100 Multifunctional Primary Test System',
    diagramType: 'cpc100',
  },
  {
    id: 'earth-resistance-tester',
    number: '12',
    name: 'Earth Resistance Tester',
    manufacturer: 'Metravi / Nippen',
    category: 'Grounding & Safety Verification',
    shortPurpose:
      'Measurement of earth pit resistance and substation earthing grid integrity for electrical safety and fault dissipation.',
    detailedUsage:
      'Used to verify individual earth electrode resistance and grounding performance in substations, solar plants, and industrial electrical installations.',
    applications: [
      'Earth electrode resistance measurement',
      'Substation and plant earthing grid audits',
      'Neutral earthing and lightning protection ground checks',
    ],
    supportedTests: [
      'Clamp-on and earth electrode resistance testing',
      'Earth grid continuity verification',
    ],
    technicalNotes: 'Deployed for routine and pre-commissioning earthing verification.',
    imageUrl: SITE_CONFIG.images.equipmentEarthTester,
    imageAlt: 'Clamp-On Earth Resistance Tester',
    diagramType: 'earth-tester',
  },
  {
    id: 'digital-multimeter',
    number: '13',
    name: 'Digital Multimeter',
    manufacturer: 'Fluke / Rishabh',
    category: 'Precision Field Measurement',
    shortPurpose:
      'Accurate measurement of AC/DC voltage, current, resistance, and control circuit continuity during testing and troubleshooting.',
    detailedUsage:
      'Essential handheld diagnostic instrument for secondary wiring verification, auxiliary supply checks, and control panel commissioning.',
    applications: [
      'AC/DC auxiliary supply and control voltage verification',
      'Control and protection loop continuity checks',
      'Panel wiring and terminal troubleshooting',
    ],
    supportedTests: [
      'AC/DC voltage and resistance measurement',
      'Control circuit continuity and diode checks',
    ],
    technicalNotes: 'Handheld digital multimeters used across all field testing teams.',
    imageUrl: SITE_CONFIG.images.equipmentMultimeter,
    imageAlt: 'Fluke Digital Multimeter',
    diagramType: 'multimeter',
  },
  {
    id: 'clamp-meter',
    number: '14',
    name: 'Clamp Meter',
    manufacturer: 'Metravi / Meco / Rishabh',
    category: 'Non-Intrusive Current Measurement',
    shortPurpose:
      'Non-intrusive measurement of primary, secondary, and leakage AC/DC currents without disconnecting live circuits.',
    detailedUsage:
      'Enables safe on-load current verification, phase balance checks, and secondary CT loop current measurement during commissioning and O&M.',
    applications: [
      'Primary and secondary load current measurement',
      'Leakage current checks on earthing and LA connections',
      'Phase balance verification in distribution panels',
    ],
    supportedTests: [
      'Non-intrusive AC/DC current measurement',
      'Secondary CT loop and leakage current checks',
    ],
    technicalNotes: 'Used for live load current and secondary loop verification.',
    imageUrl: SITE_CONFIG.images.equipmentClampMeter,
    imageAlt: 'Digital True RMS Clamp Meter',
    diagramType: 'clamp-meter',
  },
];

export const WHY_CHOOSE_US_DATA = [
  {
    number: '01',
    title: 'Professional Engineering Approach',
    description:
      'Every testing and commissioning assignment is planned and executed by qualified electrical engineers adhering to structured technical methodologies.',
    icon: 'Compass',
  },
  {
    number: '02',
    title: 'Systematic Testing Procedures',
    description:
      'Standardized field test sheets, step-by-step pre-energization checklists, and disciplined verification protocols reduce oversight and commissioning risk.',
    icon: 'ClipboardCheck',
  },
  {
    number: '03',
    title: 'Advanced Testing Equipment',
    description:
      'Equipped with dedicated diagnostic test kits for transformers, CTs/PTs, circuit breakers, protection relays, and earthing systems.',
    icon: 'Cpu',
  },
  {
    number: '04',
    title: 'Clear Technical Reporting',
    description:
      'Well-organized test reports presenting measured parameters, connection configurations, and clear diagnostic observations for engineering review.',
    icon: 'FileText',
  },
  {
    number: '05',
    title: 'Safety-Focused Work Practices',
    description:
      'Strict compliance with electrical isolation protocols, permit-to-work systems, earthing verification, and mandatory personal protective equipment.',
    icon: 'ShieldAlert',
  },
  {
    number: '06',
    title: 'Customer-Oriented Solutions',
    description:
      'Responsive scheduling, coordination with project teams and utilities, and tailored testing scopes aligned with site timelines.',
    icon: 'Users',
  },
];

/**
 * OUR PROJECTS DATA
 * Verified project experience representing solar power plants, pooling substations,
 * and high-voltage electrical installations across India.
 */
export const PROJECTS_SECTION_CONFIG = {
  heading: 'Our Projects',
  subtitle: 'Delivering Reliable Electrical Testing and Commissioning Solutions Across India',
  introduction:
    'Isolative Electricals Private Limited provides electrical testing, commissioning and diagnostic services for solar power plants, power substations and high-voltage electrical installations. Our project experience reflects our commitment to safety, quality, accuracy and reliable power infrastructure.',
};

export const CATEGORY_INTRO_CONFIG: Record<PublicProjectCategoryTab, CategoryIntroData> = {
  all: {
    id: 'all',
    tabLabel: 'All Projects',
    title: 'All Projects',
    heading: 'Powering Critical Electrical Infrastructure',
    description:
      'Isolative Electricals Pvt. Ltd. undertakes electrical testing, inspection, and commissioning activities for substations, renewable energy installations, distribution infrastructure, railway traction systems, and industrial power facilities.',
    image: SITE_CONFIG.images.categoryAllProjects,
    imageAlt:
      'High-voltage electrical power infrastructure overview featuring switchyards, power transformers, and transmission systems',
    highlights: [
      'Comprehensive testing across renewable solar parks, high-voltage AIS/GIS substations, utility distribution networks, and railway traction power.',
      'Field testing capability spanning up to 400 kV extra-high-voltage class and 250 MW utility-scale pooling infrastructure.',
      'NABL-traceable diagnostic test fleet: OMICRON, Megger, Scope, Crest, and Metravi calibrated instruments.',
      'Strict adherence to Indian Electricity Rules, IS/IEC testing standards, safety clearances, and pre-commissioning protocols.',
    ],
  },
  solar: {
    id: 'solar',
    tabLabel: 'Solar / Windmill Projects',
    title: 'Solar / Windmill Projects',
    heading: 'Solar & Windmill Power Testing & Commissioning',
    description:
      'Electrical testing and commissioning support for utility-scale solar power projects, wind turbine generation facilities, and associated pooling substations, including high-voltage equipment and power evacuation verification as applicable to each project.',
    image: SITE_CONFIG.images.categorySolarProjects,
    imageAlt:
      'Utility-scale solar power plant and modern wind turbines with electrical pooling substation',
    highlights: [
      'Turnkey testing for solar & wind pooling substations (PSS), inverter duty transformers (IDTs), and switchyards.',
      'Protection relay coordination, secondary injection testing, and grid synchronization compliance checks.',
      'Demonstrated track record across solar, wind, and clean energy installations up to 250 MW capacity and 220/33 kV voltage levels.',
      'Testing execution across recognized clean energy developers (Cleanmax, Avaada, Sunsure, Serentica, SSNNL).',
    ],
  },
  substation: {
    id: 'substation',
    tabLabel: 'Substation Projects',
    title: 'Substation Projects',
    heading: 'High-Voltage Substation Testing & Commissioning',
    description:
      'Testing and commissioning of electrical substations, including AIS/GIS systems, power transformers, switchgear, instrument transformers, protection systems, and associated equipment as applicable to the project scope.',
    image: SITE_CONFIG.images.categorySubstationProjects,
    imageAlt:
      'High-voltage AIS and GIS electrical substation with power transformers and switchgear',
    highlights: [
      'Air-Insulated (AIS) and Gas-Insulated (GIS) substation testing from 33 kV up to 400 kV extra-high-voltage class.',
      'Advanced power transformer diagnostics: SFRA, Tan Delta, Winding Resistance, Turns Ratio, and Oil BDV.',
      'Current & Voltage Transformer (CT/PT) verification: excitation curves, knee-point voltage, ratio, and polarity.',
      'Circuit breaker dynamic contact resistance measurement (DCRM), operating timing, and pole discrepancy.',
    ],
  },
  msedcl: {
    id: 'msedcl',
    tabLabel: 'MSEDCL Projects',
    title: 'MSEDCL Projects',
    heading: 'Electrical Distribution Infrastructure',
    description:
      'Electrical testing and commissioning services for distribution substations and associated power infrastructure. Project-specific equipment and service details should be shown only where verified.',
    image: SITE_CONFIG.images.categoryMsedclProjects,
    imageAlt:
      'Electrical distribution substation with power transformers and distribution switchgear',
    highlights: [
      'Testing and commissioning of 33/22 kV, 33/11 kV, and 22/11 kV distribution substations across Maharashtra.',
      'Power transformer health assessment, insulation resistance diagnostics, and secondary injection testing.',
      'Distribution switchgear, busbar continuity, and feeder protection relay calibration.',
      'Field execution covering GIS and outdoor distribution substations (Pune, Satara, Sawantwadi, Charoli).',
    ],
  },
  railway: {
    id: 'railway',
    tabLabel: 'Railway Projects',
    title: 'Railway Projects',
    heading: 'Railway Traction Power Infrastructure',
    description:
      'Testing and commissioning support for railway traction substations and associated high-voltage electrical equipment, subject to the actual scope completed at each location.',
    image: SITE_CONFIG.images.categoryRailwayProjects,
    imageAlt:
      'Railway traction substation (TSS) infrastructure with traction transformers, switchgear, and overhead electrification',
    highlights: [
      'Testing and commissioning support for Railway Traction Substations (TSS) and feeding posts.',
      'Traction power transformer diagnostics for 110/27 kV, 132/25 kV, and 220/25 kV voltage ratings.',
      'Traction circuit breaker, interrupter, and overhead catenary electrification (OHE) protection scheme checks.',
      'Field testing experience across critical traction infrastructure (Goa, Mangaon, Kharpatan, Rajewadi, Lonand).',
    ],
  },
  'sugar-cogen': {
    id: 'sugar-cogen',
    tabLabel: 'Sugar Cogen Projects',
    title: 'Sugar Cogen Projects',
    heading: 'Sugar Industry & Cogeneration Projects',
    description:
      'Electrical testing and commissioning support for sugar industry power plants and cogeneration facilities, including associated substations, transformers, generators, switchgear, and protection systems where applicable to the actual project scope.',
    image: SITE_CONFIG.images.categorySugarCogenProjects,
    imageAlt:
      'Sugar factory cogeneration plant with bagasse boilers, steam turbine generator hall, and grid-interconnection substation',
    highlights: [
      'Pre-commissioning and testing of sugar factory cogeneration power generation facilities and export substations.',
      'Turbo-generator electrical protection, excitation scheme validation, and grid synchronization testing.',
      'Generator Step-Up (GSU) and plant distribution transformer diagnostics (Tan Delta, Turns Ratio, IR, Winding Resistance).',
      'Switchgear, vacuum circuit breakers, and protection relay coordination for seasonal continuous crushing operations.',
    ],
  },
};

/**
 * Normalizes electrical capacity to a common unit (Kilowatts / kVA) for accurate numerical comparison
 * across GW, MW, kW, GVA, MVA, and kVA.
 * Returns null if no capacity is specified.
 */
export function getNormalizedCapacity(project: ProjectItem): number | null {
  if (typeof project.capacityMw === 'number' && !isNaN(project.capacityMw)) {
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

/**
 * Sorts projects in descending order according to their electrical capacity (highest capacity first, lowest last).
 * Projects with unspecified capacities are placed after projects with known capacities.
 * For projects with the same capacity, a consistent secondary sorting order (alphabetical by project name) is maintained.
 */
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

/**
 * COMPLETE VERIFIED PROJECTS LIST
 * 43 total projects:
 * - 10 MSEDCL distribution infrastructure records
 * - 8 Solar / Windmill utility-scale power projects
 * - 11 Substation projects
 * - 5 Railway traction substation (TSS) projects
 * - 9 Sugar Cogen power projects
 */
export const PROJECTS_LIST: ProjectItem[] = [
  // ==========================================
  // A. MSEDCL PROJECTS (10 Records)
  // ==========================================
  {
    id: 'msedcl-gera-world-joy',
    projectName: 'Gera World Joy, Upper Kharadi',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Pune',
    capacity: '2 × 10 MVA',
    voltageLevel: '22/11 kV',
    capacityOrVoltage: '2 × 10 MVA, 22/11 kV',
    client: 'Gera Developments / Infrastructure',
    scopeOfWork:
      'Electrical testing and pre-commissioning verification of 2 × 10 MVA, 22/11 kV substation equipment.',
    availableDetails:
      'Scope includes power transformer testing, 22 kV switchgear, protection relay secondary injection, and busbar testing.',
  },
  {
    id: 'msedcl-pusesawali',
    projectName: 'Pusesawali',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Pusesawali, Maharashtra',
    capacity: '1 × 5 MVA',
    voltageLevel: '33/22 kV',
    capacityOrVoltage: '1 × 5 MVA, 33/22 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 1 × 5 MVA, 33/22 kV distribution substation.',
    availableDetails:
      'Scope covers 1 × 5 MVA power transformer, 33 kV & 22 kV breaker timing, CT/PT verification, and protection scheme testing.',
  },
  {
    id: 'msedcl-kikwi',
    projectName: 'Kikwi',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Kikwi, Maharashtra',
    capacity: '1 × 5 MVA',
    voltageLevel: '33/22 kV',
    capacityOrVoltage: '1 × 5 MVA, 33/22 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 1 × 5 MVA, 33/22 kV distribution substation.',
    availableDetails:
      'Testing of 33/22 kV power transformer, instrument transformers, and distribution feeder protection.',
  },
  {
    id: 'msedcl-kolwgaon',
    projectName: 'Kolegaon',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Sawantwadi',
    capacity: '1 × 5 MVA',
    voltageLevel: '33/11 kV',
    capacityOrVoltage: '1 × 5 MVA, 33/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 1 × 5 MVA, 33/11 kV distribution substation.',
    availableDetails:
      'Testing of 1 × 5 MVA 33/11 kV transformer, vacuum circuit breakers, and overcurrent/earth fault relay coordination.',
  },
  {
    id: 'msedcl-mahim',
    projectName: 'Mahim',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Mahim, Maharashtra',
    capacity: '1 × 5 MVA',
    voltageLevel: '33/11 kV',
    capacityOrVoltage: '1 × 5 MVA, 33/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 1 × 5 MVA, 33/11 kV distribution substation.',
    availableDetails:
      'Insulation resistance diagnostics, turns ratio verification, and feeder bay commissioning.',
  },
  {
    id: 'msedcl-kesurdi',
    projectName: 'Kesurdi',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Satara',
    capacity: '2 × 10 MVA',
    voltageLevel: '33/22 kV',
    capacityOrVoltage: '2 × 10 MVA, 33/22 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 2 × 10 MVA, 33/22 kV substation infrastructure.',
    availableDetails:
      'Dual 10 MVA power transformer diagnostics, 33 kV switchgear panel testing, and relay calibration.',
  },
  {
    id: 'msedcl-siddapur',
    projectName: 'Siddapur',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Siddapur, Maharashtra',
    capacity: '1 × 5 MVA',
    voltageLevel: '33/11 kV',
    capacityOrVoltage: '1 × 5 MVA, 33/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 1 × 5 MVA, 33/11 kV distribution substation.',
    availableDetails:
      'Testing and verification of 33/11 kV equipment, earthing grid measurement, and pre-energization safety audit.',
  },
  {
    id: 'msedcl-pride-purple-city',
    projectName: 'Pride Purple City, Hinjewadi',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Pune',
    capacity: '2 × 10 MVA',
    voltageLevel: 'Not specified',
    capacityOrVoltage: '2 × 10 MVA; voltage not specified',
    client: 'Pride Purple Group / Infrastructure',
    scopeOfWork:
      'Electrical testing and commissioning of 2 × 10 MVA substation infrastructure.',
    availableDetails:
      'Voltage level not specified. Comprehensive electrical testing on dual 10 MVA transformers and switchgear.',
  },
  {
    id: 'msedcl-urjabhavan-gis',
    projectName: 'Urjabhavan Substation',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Maharashtra',
    capacity: 'Not specified',
    voltageLevel: '33/11 kV',
    capacityOrVoltage: '33/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 33/11 kV substation equipment.',
    availableDetails:
      'Testing and pre-commissioning of 33/11 kV substation equipment and switchgear verification.',
  },
  {
    id: 'msedcl-charoli-gis',
    projectName: 'Charoli GIS Substation',
    category: 'msedcl',
    categoryLabel: 'MSEDCL Project',
    filterCategories: ['all', 'msedcl'],
    location: 'Charoli, Pune',
    capacity: '2 × 10 MVA',
    voltageLevel: '22/11 kV',
    capacityOrVoltage: '2 × 10 MVA, 22/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 2 × 10 MVA, 22/11 kV GIS substation.',
    availableDetails:
      'GIS switchgear testing, 2 × 10 MVA transformer diagnostics, SF6 gas pressure verification, and protection trip logic checks.',
  },

  // ==========================================
  // B. SOLAR / WINDMILL PROJECTS (8 Records)
  // ==========================================
  {
    id: 'solar-ghatanji-100mw',
    projectName: 'Ghatanji Solar Power Project',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Yavatmal, Maharashtra',
    capacity: '100 MW',
    capacityMw: 100,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '100 MW, 132/33 kV',
    client: 'Cleanmax Energy Solutions Pvt. Ltd.',
    scopeOfWork:
      'Comprehensive electrical testing and commissioning for 100 MW solar power project and 132/33 kV pooling substation.',
    availableDetails:
      'Testing of inverter duty transformers, 132/33 kV pooling substation switchyard, protection relay coordination, and grid synchronization.',
  },
  {
    id: 'solar-avaada-keij-100mw',
    projectName: 'Avaada Solar Project',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Keij, Beed, Maharashtra',
    capacity: '100 MW',
    capacityMw: 100,
    voltageLevel: 'Not specified',
    capacityOrVoltage: '100 MW',
    client: 'Avaada Energy',
    scopeOfWork:
      'Comprehensive electrical testing and commissioning services for 100 MW utility-scale solar project.',
    availableDetails:
      'HT/LT cabling verification, solar inverter duty transformers, array testing, and protection validation.',
  },
  {
    id: 'solar-dhotri-substation',
    projectName: 'Dhotri Solar Project',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Solapur, Maharashtra',
    capacity: '80 MW',
    capacityMw: 80,
    voltageLevel: 'Not specified',
    capacityOrVoltage: '80 MW',
    client: 'Sunsure Energy Pvt. Ltd.',
    scopeOfWork:
      'Electrical testing and commissioning support for 80 MW solar power plant and substation.',
    availableDetails:
      'Turnkey electrical testing for 80 MW solar pooling substation. Inverter duty transformer diagnostics, breaker timing, and protection scheme checks.',
  },
  {
    id: 'solar-ssnnl-10mw',
    projectName: 'SSNNL Solar Project, Vadodara',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Vadodara, Gujarat',
    capacity: '10 MW',
    capacityMw: 10,
    voltageLevel: '66/11 kV',
    capacityOrVoltage: '10 MW, 66/11 kV',
    client: 'Sardar Sarovar Narmada Nigam Ltd.',
    scopeOfWork:
      'Electrical testing and commissioning of 66/11 kV, 10 MW solar power installation.',
    availableDetails:
      'Canal-top / ground mounted solar testing, 66/11 kV inverter transformer verification, and pre-commissioning compliance reporting.',
  },
  {
    id: 'solar-mol-manjarwadi-250mw',
    projectName: 'Mol Manjarwadi Solar Park',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Maharashtra',
    capacity: '150 MW',
    capacityMw: 150,
    voltageLevel: '220/33 kV',
    capacityOrVoltage: '150 MW',
    scopeOfWork:
      'Electrical testing and commissioning for 150 MW solar park pooling substation (PSS).',
    availableDetails:
      'Large-scale 150 MW pooling substation pre-commissioning, 220 kV switchyard testing, transformer diagnostics, and protection relay testing.',
  },
  {
    id: 'solar-avaada-amravati-200mw',
    projectName: 'Avaada Solar Project',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Amravati, Maharashtra',
    capacity: '200 MW',
    capacityMw: 200,
    voltageLevel: 'Not specified',
    capacityOrVoltage: '200 MW',
    client: 'Avaada Energy',
    scopeOfWork:
      'Electrical testing and commissioning for 200 MW utility-scale solar project.',
    availableDetails:
      'Comprehensive pre-commissioning diagnostics for 200 MW solar power plant and power collection network.',
  },
  {
    id: 'solar-karajgi-50mw',
    projectName: 'Karajgi Solar Farm',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Solapur, Maharashtra',
    capacity: '50 MW',
    capacityMw: 50,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '50 MW, 132/33 kV',
    scopeOfWork:
      'Electrical testing and commissioning for 50 MW, 132/33 kV solar farm and substation.',
    availableDetails:
      '50 MW solar generation field, 132/33 kV power transformer, circuit breaker testing, and protection validation.',
  },
  {
    id: 'solar-serentica-phase-2',
    projectName: '130 MW – 220/33 KV PSS, Phase II',
    category: 'solar',
    categoryLabel: 'Solar / Windmill Project',
    filterCategories: ['all', 'solar'],
    location: 'Washi, Kallam, Maharashtra',
    capacity: '130 MW',
    capacityMw: 130,
    voltageLevel: '220/33 KV',
    capacityOrVoltage: '130 MW, 220/33 KV',
    client: 'Serentica Renewable Energy Pvt. Ltd.',
    scopeOfWork:
      'High-voltage electrical testing and commissioning solutions for the 130 MW, 220/33 KV Phase II Pooling Substation, ensuring protection integrity and grid readiness.',
    availableDetails:
      '220/33 KV switchyard pre-commissioning, relay coordination, primary injection, and synchronization verification.',
  },

  // ==========================================
  // C. SUBSTATION PROJECTS (11 Records)
  // ==========================================
  {
    id: 'substation-adani-connex',
    projectName: 'Adani Connex GIS Substation, Bhosari (PNQ 26 / Pimpri PNQ 27)',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Bhosari / Pimpri, Pune',
    voltageLevel: '220/33 kV',
    capacityOrVoltage: '220/33 kV',
    associatedCompany: 'Tejas Electricals',
    scopeOfWork:
      'Electrical testing and commissioning of 220/33 kV GIS substation infrastructure.',
    availableDetails:
      'Gas-Insulated Substation (GIS) testing at 220/33 kV for Adani Connex data centre facility. Associated contractor: Tejas Electricals.',
  },
  {
    id: 'substation-nextra-data-centre',
    projectName: 'Nextra Data Centre GIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Maharashtra',
    voltageLevel: '220/33 kV',
    capacityOrVoltage: '220/33 kV',
    associatedCompany: 'Shreetech',
    scopeOfWork:
      'Electrical testing and commissioning of 220/33 kV GIS substation for data centre facility.',
    availableDetails:
      'Testing of 220/33 kV GIS switchgear, power transformers, and critical power reliability protection. Associated contractor: Shreetech.',
  },
  {
    id: 'substation-vinati-organics',
    projectName: 'Vinati Organics GIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Chiplun, Maharashtra',
    voltageLevel: '220/33 kV',
    capacityOrVoltage: '220/33 kV',
    associatedCompany: 'Vinati Organics',
    scopeOfWork:
      'Electrical testing and commissioning of 220/33 kV GIS substation.',
    availableDetails:
      'Industrial chemical plant 220/33 kV GIS substation pre-commissioning, transformer diagnostics, and protection relay testing.',
  },
  {
    id: 'substation-sona-alloys',
    projectName: 'Sona Alloys AIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Lonand, Maharashtra',
    voltageLevel: '220/6.6 kV',
    capacityOrVoltage: '220/6.6 kV',
    associatedCompany: 'Sona Alloys',
    scopeOfWork:
      'Electrical testing and commissioning of 220/6.6 kV AIS substation.',
    availableDetails:
      'Heavy industrial steel alloy plant 220/6.6 kV AIS substation testing, including step-down transformer and switchgear commissioning.',
  },
  {
    id: 'substation-dhanora',
    projectName: 'Dhanora Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Dhanora, Maharashtra',
    voltageLevel: '220/33 kV',
    capacityOrVoltage: '220/33 kV',
    associatedCompany: 'Vaibhavi Electricals',
    scopeOfWork:
      'Electrical testing and commissioning of 220/33 kV substation.',
    availableDetails:
      '220/33 kV substation pre-commissioning testing. Associated contractor: Vaibhavi Electricals.',
  },
  {
    id: 'substation-shengaon-ais',
    projectName: 'Sengaon AIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Sengaon, Hingoli, Maharashtra',
    capacity: '80 MW AC',
    capacityMw: 80,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '80 MW AC, 132/33 kV',
    associatedCompany: 'TS Wind Power Developers',
    scopeOfWork:
      'Electrical testing and commissioning of 80 MW AC, 132/33 kV AIS pooling substation.',
    availableDetails:
      'Pooling substation pre-commissioning verification for renewable power generation. Associated contractor: TS Wind Power Developers.',
  },
  {
    id: 'substation-parbhani-ais',
    projectName: 'Parbhani AIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Parbhani, Maharashtra',
    capacity: '70 MW AC',
    capacityMw: 70,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '70 MW AC, 132/33 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 70 MW AC, 132/33 kV AIS substation.',
    availableDetails:
      '70 MW AC pooling substation diagnostics, 132/33 kV switchyard equipment, breaker timing, and protection scheme verification.',
  },
  {
    id: 'substation-jalkot-ais',
    projectName: 'Jalkot AIS Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Jalkot, Latur, Maharashtra',
    capacity: '50 MW AC',
    capacityMw: 50,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '50 MW AC, 132/33 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 50 MW AC, 132/33 kV AIS substation.',
    availableDetails:
      'Testing of 50 MW AC pooling substation, 132/33 kV power transformer, protection relays, and busbar synchronization.',
  },
  {
    id: 'substation-kfil-solar-pss',
    projectName: 'KFIL Solar Power Project Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Mantha, Jalna, Maharashtra',
    capacity: '75 MW AC',
    capacityMw: 75,
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '75 MW AC, 132/33 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 75 MW AC, 132/33 kV solar power project substation.',
    availableDetails:
      '75 MW AC solar pooling substation testing, 132/33 kV transformers, circuit breakers, and protection relays.',
  },
  {
    id: 'substation-nagothane-400kv',
    projectName: 'Nagothane Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Nagothane, Raigad District, Maharashtra',
    capacity: 'Not specified',
    voltageLevel: '400 KV',
    capacityOrVoltage: '400 KV',
    client: 'A.B. Corporation',
    scopeOfWork:
      'Specialized electrical testing, diagnostics and pre-commissioning verification for the 400 KV extra-high-voltage (EHV) substation infrastructure.',
    availableDetails:
      'EHV power transformers, 400 KV switchgear, SFRA, Tan Delta, dynamic breaker testing, and line protection relay scheme verification.',
  },
  {
    id: 'substation-bibewadi',
    projectName: 'Bibewadi Substation',
    category: 'substation',
    categoryLabel: 'Substation Project',
    filterCategories: ['all', 'substation'],
    location: 'Pune, Maharashtra',
    voltageLevel: '132/33 kV',
    capacityOrVoltage: '132/33 kV',
    scopeOfWork: 'Details will be updated soon',
    availableDetails:
      '132/33 kV substation pre-commissioning and electrical testing. Technical parameters will be updated upon client verification.',
  },

  // ==========================================
  // D. RAILWAY PROJECTS (5 Records)
  // ==========================================
  {
    id: 'railway-goa-tss',
    projectName: 'Goa Traction Substation (TSS)',
    category: 'railway',
    categoryLabel: 'Railway Project',
    filterCategories: ['all', 'railway'],
    location: 'Goa',
    voltageLevel: '110/27 kV',
    capacityOrVoltage: '110/27 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 110/27 kV railway traction substation (TSS).',
    availableDetails:
      'Traction power transformer testing, 110 kV & 27 kV traction switchgear, catenary feeder protection, and interrupter timing verification.',
  },
  {
    id: 'railway-mangaon-tss',
    projectName: 'Mangaon Traction Substation',
    category: 'railway',
    categoryLabel: 'Railway Project',
    filterCategories: ['all', 'railway'],
    location: 'Mangaon, Maharashtra',
    capacity: '21.6 MVA',
    voltageLevel: '110/27 kV',
    capacityOrVoltage: '21.6 MVA, 110/27 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 21.6 MVA, 110/27 kV railway traction substation.',
    availableDetails:
      '21.6 MVA traction transformer testing, insulation resistance, turns ratio, and railway electrification protection coordination.',
  },
  {
    id: 'railway-kharpatan-tss',
    projectName: 'Kharpatan Traction Substation',
    category: 'railway',
    categoryLabel: 'Railway Project',
    filterCategories: ['all', 'railway'],
    location: 'Kharpatan, Maharashtra',
    capacity: '30.24 MVA',
    voltageLevel: '132/25 kV',
    capacityOrVoltage: '30.24 MVA, 132/25 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 30.24 MVA, 132/25 kV railway traction substation.',
    availableDetails:
      'Testing of 30.24 MVA traction transformer, 132/25 kV switchgear, vacuum interrupters, and traction feeder protection panels.',
  },
  {
    id: 'railway-rajewadi-tss',
    projectName: 'Rajewadi Traction Substation',
    category: 'railway',
    categoryLabel: 'Railway Project',
    filterCategories: ['all', 'railway'],
    location: 'Rajewadi, Maharashtra',
    capacity: '30.24 MVA',
    voltageLevel: '220/25 kV',
    capacityOrVoltage: '30.24 MVA, 220/25 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 30.24 MVA, 220/25 kV railway traction substation.',
    availableDetails:
      'High-voltage 220/25 kV traction transformer testing, 30.24 MVA capacity rating, trackside feeder breakers, and catenary protection.',
  },
  {
    id: 'railway-lonand-tss',
    projectName: 'Lonand Traction Substation',
    category: 'railway',
    categoryLabel: 'Railway Project',
    filterCategories: ['all', 'railway'],
    location: 'Lonand, Maharashtra',
    voltageLevel: '220/25 kV',
    capacityOrVoltage: '220/25 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 220/25 kV railway traction substation.',
    availableDetails:
      '220/25 kV railway traction power system pre-commissioning, traction breaker testing, and earthing system verification.',
  },

  // ==========================================
  // E. SUGAR COGEN PROJECTS (9 Records)
  // Public category 'sugar-cogen'
  // ==========================================
  {
    id: 'sugar-autade',
    projectName: 'Autade Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Mangalwedha',
    capacity: '18 MW',
    capacityMw: 18,
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV, 18 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV, 18 MW sugar factory cogeneration plant.',
    availableDetails:
      'Co-generation turbo-generator step-up transformer testing, 132/11 kV switchyard, generator protection, and synchronization checks.',
  },
  {
    id: 'sugar-panchaganga',
    projectName: 'Panchaganga Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Mahalgaon, Vaijapur',
    capacity: '32.7 MW',
    capacityMw: 32.7,
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV, 32.7 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV, 32.7 MW sugar factory cogeneration system.',
    availableDetails:
      '32.7 MW co-gen power facility pre-commissioning, 132/11 kV transformer diagnostics, CT/PT verification, and export feeder protection.',
  },
  {
    id: 'sugar-rajaram',
    projectName: 'Rajaram Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Kolhapur',
    capacity: '18.5 MW',
    capacityMw: 18.5,
    voltageLevel: '110/11 kV',
    capacityOrVoltage: '110/11 kV, 18.5 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 110/11 kV, 18.5 MW sugar factory cogen power infrastructure.',
    availableDetails:
      '18.5 MW cogeneration plant testing, 110/11 kV step-up transformer, switchgear panel testing, and relay coordination.',
  },
  {
    id: 'sugar-ambalika',
    projectName: 'Ambalika Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Daund',
    capacity: '23.5 / 18 / 6.5 MW',
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV, 23.5 / 18 / 6.5 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV, 23.5 / 18 / 6.5 MW sugar cogeneration facility.',
    availableDetails:
      'Multi-generator cogen unit configuration (23.5 / 18 / 6.5 MW), 132/11 kV switchyard, differential protection, and export bay commissioning.',
  },
  {
    id: 'sugar-swami-samarth',
    projectName: 'Swami Samarth Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Shirasgaon',
    capacity: '14 MW',
    capacityMw: 14,
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV, 14 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV, 14 MW sugar factory cogen power system.',
    availableDetails:
      '14 MW cogeneration testing, 132/11 kV transformer, circuit breakers, generator protection relaying, and synchronization testing.',
  },
  {
    id: 'sugar-jai-hind',
    projectName: 'Jai Hind Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Solapur',
    capacity: 'Not specified',
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV sugar factory substation.',
    availableDetails:
      '132/11 kV substation pre-commissioning, transformer diagnostics, and switchgear protection. Capacity details will be updated soon.',
  },
  {
    id: 'sugar-rayat-athani',
    projectName: 'Rayat Athani Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Karad',
    capacity: 'Not specified',
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV sugar factory power infrastructure.',
    availableDetails:
      '132/11 kV sugar factory electrical installation testing, busbar continuity, and protection scheme testing.',
  },
  {
    id: 'sugar-datta-india',
    projectName: 'Datta India Sakharwadi',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Sakharwadi, Maharashtra',
    capacity: 'Not specified',
    voltageLevel: '132/11 kV',
    capacityOrVoltage: '132/11 kV',
    scopeOfWork:
      'Electrical testing and commissioning of 132/11 kV sugar factory cogeneration electrical infrastructure.',
    availableDetails:
      'Testing and verification of 132/11 kV sugar factory electrical equipment, step-up transformers, and protection systems.',
  },
  {
    id: 'sugar-shripati',
    projectName: 'Shripati Sugar',
    category: 'sugar-cogen',
    categoryLabel: 'Sugar Cogen Project',
    filterCategories: ['all', 'sugar-cogen'],
    location: 'Daphalapur',
    capacity: '12 MW',
    capacityMw: 12,
    voltageLevel: 'Not specified',
    capacityOrVoltage: '12 MW',
    scopeOfWork:
      'Electrical testing and commissioning of 12 MW sugar factory power facility.',
    availableDetails:
      '12 MW cogen turbine electrical testing, generator protection, and associated medium-voltage switchgear commissioning.',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'sr-testing-engineer',
    position: 'Sr. Testing Engineer',
    experience: 'Relevant Field Experience in Electrical Testing & Commissioning',
    location: 'Khandala (Satara) / Project Sites',
    employmentType: 'Full-Time',
    shortDescription:
      'Lead on-site testing, commissioning, and diagnostic assignments for power transformers, CTs/PTs, circuit breakers, protection relays, and switchyards.',
    keyResponsibilities: [
      'Execute and supervise advanced diagnostic tests (Tan Delta, SFRA, CPC 100, CT Analyzer, Relay Testing)',
      'Prepare and verify comprehensive technical test reports and commissioning protocols',
      'Coordinate with client engineering teams and enforce strict site safety practices',
    ],
  },
  {
    id: 'jr-testing-engineer',
    position: 'Jr. Testing Engineer',
    experience: 'Entry to Mid-Level Field Testing Experience',
    location: 'Khandala (Satara) / Project Sites',
    employmentType: 'Full-Time',
    shortDescription:
      'Support field testing and commissioning operations across transformers, switchgear panels, instrument transformers, and earthing systems.',
    keyResponsibilities: [
      'Conduct equipment setup, test lead connections, and diagnostic measurements under guidance',
      'Record accurate field readings for IR, winding resistance, turns ratio, and earth testing',
      'Maintain testing instruments and follow site EHS procedures',
    ],
  },
  {
    id: 'graduate-trainee-engineer',
    position: 'Graduate Trainee Engineer',
    experience: 'Fresh B.E. / B.Tech (Electrical Engineering)',
    location: 'Khandala (Satara) / Project Sites',
    employmentType: 'Full-Time (Trainee)',
    shortDescription:
      'Structured hands-on engineering training in electrical power system testing, protection schemes, and substation commissioning.',
    keyResponsibilities: [
      'Learn practical operation of transformer, switchgear, and relay testing instruments',
      'Assist testing engineers during site pre-commissioning and maintenance activities',
      'Support technical documentation, schematic review, and test report preparation',
    ],
  },
  {
    id: 'diploma-trainee-engineer',
    position: 'Diploma Trainee Engineer',
    experience: 'Fresh Diploma in Electrical Engineering',
    location: 'Khandala (Satara) / Project Sites',
    employmentType: 'Full-Time (Trainee)',
    shortDescription:
      'Field-oriented training program focused on electrical equipment testing, panel verification, and preventive maintenance practices.',
    keyResponsibilities: [
      'Assist in on-site testing of transformers, CTs, PTs, cables, and earthing pits',
      'Support testing kit preparation, cable handling, and safety compliance at project sites',
      'Build practical skills in electrical diagnostics and commissioning workflows',
    ],
  },
  {
    id: 'iti-trainee',
    position: 'ITI Trainee',
    experience: 'Fresh ITI (Electrician / Wireman)',
    location: 'Khandala (Satara) / Project Sites',
    employmentType: 'Full-Time (Trainee)',
    shortDescription:
      'Practical field role assisting engineering teams in electrical installations, testing connections, panel wiring checks, and maintenance support.',
    keyResponsibilities: [
      'Assist with test equipment setup, earthing connections, and tool management on site',
      'Support panel wiring continuity checks and preventive maintenance tasks',
      'Adhere strictly to electrical safety guidelines and PPE usage',
    ],
  },
  {
    id: 'office-admin',
    position: 'Office Admin',
    experience: 'Administrative & Office Coordination Experience',
    location: 'Khandala, Dist. Satara (Main Office)',
    employmentType: 'Full-Time',
    shortDescription:
      'Manage day-to-day office administration, documentation, client correspondence, and project team coordination at our Khandala office.',
    keyResponsibilities: [
      'Coordinate client enquiries, test report formatting, and office documentation',
      'Support scheduling, logistics, and record-keeping for site testing teams',
      'Maintain vendor, billing, and general office administrative workflows',
    ],
  },
];

export const CLIENTS_LIST: ClientItem[] = [
  {
    id: 'tata-power',
    name: 'TATA POWER',
    subtitle: 'Power Generation & Utility',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'jsw-energy',
    name: 'JSW Energy',
    subtitle: 'Power Generation & Energy',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'toshiba',
    name: 'TOSHIBA',
    subtitle: 'Leading Innovation',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'acg',
    name: 'ACG',
    subtitle: 'Make it better.',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'schreiber',
    name: 'Schreiber',
    subtitle: 'Food & Industrial Processing',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'schneider-electric',
    name: 'Schneider Electric',
    subtitle: 'Energy Management & Automation',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'kirloskar-electric',
    name: 'KIRLOSKAR ELECTRIC',
    subtitle: 'Electrical Engineering & Rotating Machines',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'nipro',
    name: 'NIPRO',
    subtitle: 'Live Longer. Live Better.',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'sterling-and-wilson',
    name: 'STERLING & WILSON',
    subtitle: 'Turnkey MEP & Renewable EPC',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'hoganas',
    name: 'Höganäs',
    subtitle: 'Metal Powders & Industrial Manufacturing',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'kraft-powercon',
    name: 'KRAFT POWERCON',
    subtitle: 'Industrial Power Conversion',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'esskay',
    name: 'Esskay',
    subtitle: 'Electrical & Industrial Systems',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'lnt-construction',
    name: 'L&T Construction',
    subtitle: 'Water & Effluent Treatment',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'skyfri-energy',
    name: 'Skyfri Energy',
    subtitle: 'Solar & Clean Energy Operations',
    sector: 'solar-renewable',
    sectorLabel: 'Solar & Renewables',
  },
  {
    id: 'inspire-clean-energy',
    name: 'inspire',
    subtitle: 'CLEAN ENERGY',
    sector: 'solar-renewable',
    sectorLabel: 'Solar & Renewables',
  },
  {
    id: 'sudhir',
    name: 'SUDHIR',
    subtitle: 'Powering The Future',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'kec-international',
    name: 'KEC',
    subtitle: 'KEC INTERNATIONAL LIMITED',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'shree-renuka-sugars',
    name: 'SHREE RENUKA SUGARS',
    subtitle: 'Co-Generation & Industrial Processing',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'bhageria-industries',
    name: 'Bhageria Industries Limited',
    subtitle: 'Chemicals & Solar Power',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'volt-age-energy',
    name: 'VOLT-AGE',
    subtitle: 'ENERGY PVT. LTD.',
    sector: 'power-oem',
    sectorLabel: 'Power & Electrical',
  },
  {
    id: 'amplus-solar',
    name: 'AMPLUS SOLAR',
    subtitle: 'A member of Gentari group',
    sector: 'solar-renewable',
    sectorLabel: 'Solar & Renewables',
  },
  {
    id: 'jubilant-ingrevia',
    name: 'JUBILANT INGREVIA',
    subtitle: 'Life Sciences & Specialty Chemicals',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
  {
    id: 'meil',
    name: 'meil',
    subtitle: 'Megha Engineering & Infrastructures',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'shreetech',
    name: 'ShreeTech',
    subtitle: 'We Engineer Infinite Possibilities',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'kalpa-taru',
    name: 'KALPA-TARU',
    subtitle: 'POWER TRANSMISSION LIMITED',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'cleanmax',
    name: 'CleanMax',
    subtitle: 'POWERING SUSTAINABILITY',
    sector: 'solar-renewable',
    sectorLabel: 'Solar & Renewables',
  },
  {
    id: 'onix-renewable',
    name: 'onix',
    subtitle: 'Renewable Limited',
    sector: 'solar-renewable',
    sectorLabel: 'Solar & Renewables',
  },
  {
    id: 'lnw-construction',
    name: 'L&W',
    subtitle: 'BUILDING WITH INTEGRITY',
    sector: 'epc-infra',
    sectorLabel: 'EPC & Infrastructure',
  },
  {
    id: 'paranjape-autocast',
    name: 'PARANJAPE AUTOCAST PVT. LTD.',
    subtitle: 'Automotive & Industrial Foundry',
    sector: 'industrial',
    sectorLabel: 'Industrial & Manufacturing',
  },
];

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

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'power-generation',
    number: '01',
    name: 'Power Generation Plants',
    tagline: 'Thermal, Hydro & Captive Power Stations',
    description:
      'Thermal, co-generation, hydro, biomass, and captive power generating stations requiring generator protection, GSU transformer testing, and synchronization.',
    image: thermalPowerPlantImg,
    imageAlt:
      'Power Generation Plants - Coal-based thermal power generation station with cooling towers, chimneys, turbine hall, and 400 kV high-voltage electrical switchyard',
    voltageLevels: 'Up to 400 kV & EHV Systems',
    capabilities: [
      'Generator step-up (GSU) and unit auxiliary transformer commissioning',
      'Generator protection relay calibration, secondary injection, and scheme validation',
      'Medium and high-voltage switchgear testing, VCB, and SF6 circuit breakers',
      'Busbar protection, excitation systems, and synchronization testing',
    ],
    equipmentTested: [
      'GSU Transformers & UATs',
      'Generator Protection Panels',
      'EHV Switchyard & Circuit Breakers',
      'Current & Potential Transformers (CT/PT)',
    ],
    featuredProjects: 'Thermal stations, captive turbo-generator units, and co-gen interfaces',
  },
  {
    id: 'transmission-distribution',
    number: '02',
    name: 'Transmission & Distribution Utilities',
    tagline: 'High-Voltage & Extra-High-Voltage Grid Networks',
    description:
      'MSETCL, MSEDCL and state transmission utilities operating switchyards from 11 kV, 22 kV, 33 kV, 66 kV, 132 kV, 220 kV up to 400 kV.',
    image: transmissionGridIndiaImg,
    imageAlt:
      'Transmission & Distribution Utilities - 400 kV and 220 kV electrical substation with power transformers, SF6 circuit breakers, gantry busbars, and transmission towers',
    voltageLevels: '33 kV, 66 kV, 132 kV, 220 kV & 400 kV',
    capabilities: [
      'Complete pre-commissioning of air-insulated (AIS) and gas-insulated (GIS) substations',
      'High-voltage power transformer condition diagnostics: Tan Delta, SFRA, DFRA, and winding resistance',
      'Circuit breaker timing analysis, dynamic contact resistance, and contact stroke measurement',
      'Instrument transformer ratio, excitation, phase angle, and knee-point validation',
    ],
    equipmentTested: [
      '400 kV / 220 kV Power Transformers',
      'SF6 Gas Circuit Breakers',
      'CT / PT & CVT Instrument Transformers',
      'Numerical Distance & Differential Relays',
    ],
    featuredProjects: '400 kV Nagothane Substation, 220 kV Pooling Substations, and regional grids',
  },
  {
    id: 'renewable-energy-solar',
    number: '03',
    name: 'Renewable Energy & Solar Power',
    tagline: 'Utility-Scale Solar Parks & Clean Energy Interconnections',
    description:
      'Utility-scale solar power parks, pooling substations (PSS), and wind farms (e.g. Serentica, Sunsure, Avaada, CleanMax).',
    image: solarPowerIndiaImg,
    imageAlt:
      'Renewable Energy & Solar Power - Utility-scale solar power park in India with photovoltaic arrays, inverter stations, and pooling substation at sunrise',
    voltageLevels: '33 kV Inverter Bays to 220 kV / 400 kV Evacuation',
    capabilities: [
      'Pooling substation (PSS) testing and statutory commissioning for grid tie-in',
      'Inverter duty transformer (IDT) testing and insulation diagnostics',
      'HT switchgear panels, vacuum circuit breakers, and protection scheme setup',
      'Grid compliance verification, anti-islanding, and CEIG statutory inspection readiness',
    ],
    equipmentTested: [
      'Inverter Duty Transformers (IDTs)',
      'Solar Pooling Substation (PSS) Transformers',
      '33 kV HT Switchgear & Ring Main Units',
      'Grid Interconnection Bay Protection Relays',
    ],
    featuredProjects: '100 MW CleanMax, 100 MW Dhotri, 130 MW PSS Phase 2',
  },
  {
    id: 'sugar-cogeneration',
    number: '04',
    name: 'Sugar Industries & Cogeneration Plants',
    tagline: 'Agro-Industrial Processing & Steam Co-Generation',
    description:
      'Sugar mills and ethanol distilleries (e.g. Shree Renuka Sugars) operating bagasse-fired cogeneration plants feeding power to the grid.',
    image: sugarCogenIndiaImg,
    imageAlt:
      'Sugar Industries & Cogeneration Plants - Modern sugar factory with bagasse co-generation plant, red-and-white striped chimneys, and high-voltage switchyard',
    voltageLevels: '415 V, 3.3 kV, 6.6 kV, 11 kV & 33 kV',
    capabilities: [
      'Turbine-generator electrical protection and synchronizing scheme commissioning',
      'Mill drive motors, high-voltage induction motors, and starter panel testing',
      'Distribution transformer testing, oil breakdown voltage, and Tan Delta diagnostics',
      'Seasonal pre-crushing maintenance testing and emergency shutdown support',
    ],
    equipmentTested: [
      'Co-Generation Step-Up Transformers',
      'Heavy Mill Drive & Boiler Feed Motors',
      '11 kV / 33 kV Distribution Switchgear',
      'Motor Protection & Overcurrent Relays',
    ],
    featuredProjects: 'Integrated sugar mills, bagasse co-gen units, and distillery power plants',
  },
  {
    id: 'manufacturing-heavy-industries',
    number: '05',
    name: 'Manufacturing & Heavy Industries',
    tagline: 'Automotive, Steel, Foundries & Industrial Manufacturing',
    description:
      'Automobile assembly, foundries, forging units, and continuous production lines where power outages cause severe production losses.',
    image: industryManufacturingImg,
    imageAlt:
      'Manufacturing & Heavy Industries - Modern heavy manufacturing facility with industrial machinery, switchgear, and factory power infrastructure',
    voltageLevels: '415 V to 33 kV / 110 kV Substation Infeeds',
    capabilities: [
      'Plant main receiving substation (MRSS) testing and commissioning',
      'Furnace transformer, rectifier transformer, and reactive power compensation testing',
      'Busduct thermography, insulation resistance, and contact resistance testing',
      'Annual turnaround preventive maintenance and scheduled shutdown testing',
    ],
    equipmentTested: [
      'Industrial Plant Infeed Transformers',
      'Heavy Duty Motor Control Centers (MCC)',
      'High-Capacity Circuit Breakers (VCB/ACB)',
      'Capacitor Banks & Harmonic Filters',
    ],
    featuredProjects: 'Automotive foundries, precision fabrication plants, and heavy engineering shops',
  },
  {
    id: 'chemical-pharma-process',
    number: '06',
    name: 'Chemical, Pharma & Process Facilities',
    tagline: 'Continuous Process Plants & Regulated Environments',
    description:
      'Continuous batch and chemical plants with sensitive power requirements (e.g. Jubilant Ingrevia, Bhageria Industries).',
    image: chemicalProcessIndiaImg,
    imageAlt:
      'Chemical, Pharma & Process Facilities - Modern chemical and process facility with distillation columns, pipe racks, storage tanks, and electrical substation',
    voltageLevels: '415 V to 33 kV Continuous Reliable Feeders',
    capabilities: [
      'High-reliability dual-infeed substation testing and auto-transfer scheme verification',
      'Explosion-proof area electrical equipment testing and insulation integrity checks',
      'Critical process batch protection coordination and relay selectivity analysis',
      'Earth pit resistance audits, grid continuity, and clean power distribution audits',
    ],
    equipmentTested: [
      'Dry-Type & Cast Resin Transformers',
      'Critical Process Switchboards & PCC/MCC',
      'Uninterrupted Power System Interties',
      'Earth Grids & Lightning Protection Systems',
    ],
    featuredProjects: 'Specialty chemical complexes, active pharmaceutical ingredient (API) plants',
  },
  {
    id: 'infrastructure-commercial',
    number: '07',
    name: 'Infrastructure & Commercial Buildings',
    tagline: 'Canal & Lift Irrigation, Commercial & Heavy Infrastructure',
    description:
      'Canal irrigation, lift irrigation projects, commercial complexes, data centers, and heavy infrastructure.',
    image: liftIrrigationInfraImg,
    imageAlt:
      'Infrastructure & Commercial Buildings - Canal irrigation and lift irrigation pump house with electrical substation',
    voltageLevels: 'Dual 33 kV / 11 kV Feeds to 415 V Precision Distribution',
    capabilities: [
      'Commercial complex and data center power distribution commissioning and load bank coordination',
      'Lift irrigation pump motor starters, soft starters, and VFD commissioning',
      'Thermal imaging inspection of electrical panels, busway taps, and cable terminations',
      'Earthing system testing for low-impedance sensitive electronics and IT equipment',
    ],
    equipmentTested: [
      'Precision Power Transformers & Cast Resin Units',
      'Medium-Voltage Incomers & Vacuum Breakers',
      'Heavy Turbine Pump Motors & Starters',
      'Harmonic Mitigation & Static Transfer Systems',
    ],
    featuredProjects: 'Lift irrigation projects, canal headworks, data centers, and commercial tech parks',
  },
  {
    id: 'epc-electrical-contractors',
    number: '08',
    name: 'EPC & Electrical Contractors',
    tagline: 'Turnkey Substation & Transmission Grid Execution',
    description:
      'Turnkey engineering contractors (e.g. L&T Construction, Sterling & Wilson, KEC International, Kalpataru).',
    image: epcContractorsSubstationImg,
    imageAlt:
      'EPC & Electrical Contractors - Substation construction and turnkey project execution with engineers',
    voltageLevels: '11 kV, 33 kV, 66 kV, 132 kV, 220 kV & 400 kV',
    capabilities: [
      'Third-party statutory pre-commissioning testing for EPC contractors',
      'Power transformer Tan Delta, SFRA, turns ratio, and magnetic balance',
      'Switchyard GIS & AIS circuit breaker timing, CRM, and relay coordination',
      'Joint inspection witness, CEIG approval documentation, and hand-over testing',
    ],
    equipmentTested: [
      'EHV Power Transformers & Bushings',
      '400 kV / 220 kV Gas Insulated & Air Insulated Switchgear',
      'Protection Relay Panels & Control Schemes',
      'Instrument Transformers (CT / PT / CVT)',
    ],
    featuredProjects: 'Turnkey transmission substations, industrial power bays, and solar evacuation corridors',
  },
];


