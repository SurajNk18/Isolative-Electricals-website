import React from 'react';
import {
  Zap,
  Activity,
  ShieldCheck,
  Cpu,
  Layers,
  Gauge,
  Timer,
  Sliders,
  Sun,
  Building2,
  Radio,
  SlidersHorizontal,
  Droplets,
  Percent,
  CheckCircle2,
  BarChart3,
  Flame,
  Search,
} from 'lucide-react';

export interface ServiceElectricalIconProps {
  name: string;
  className?: string;
}

export const ServiceElectricalIcon: React.FC<ServiceElectricalIconProps> = ({
  name,
  className = 'w-6 h-6',
}) => {
  const normalized = (name || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (normalized) {
    case 'transformer':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <circle cx="8" cy="12" r="5" />
          <circle cx="16" cy="12" r="5" />
          <path d="M8 7V3" />
          <path d="M16 17v4" />
        </svg>
      );

    case 'currenttransformer':
    case 'ct':
    case 'ctanalyzer':
      return <Gauge className={className} />;

    case 'voltagetransformer':
    case 'pt':
    case 'potentialtransformer':
      return <Zap className={className} />;

    case 'waveform':
    case 'frequency':
      return <Activity className={className} />;

    case 'windingresistance':
    case 'resistance':
      return <Cpu className={className} />;

    case 'insulation':
    case 'shieldcheck':
      return <ShieldCheck className={className} />;

    case 'turnsratio':
    case 'tandelta':
      return <Percent className={className} />;

    case 'oiltesting':
    case 'bdv':
      return <Droplets className={className} />;

    case 'relay':
      return <Radio className={className} />;

    case 'timing':
      return <Timer className={className} />;

    case 'contactresistance':
    case 'hipot':
      return <Zap className={className} />;

    case 'circuitbreaker':
    case 'dcrm':
      return <SlidersHorizontal className={className} />;

    case 'solar':
      return <Sun className={className} />;

    case 'substation':
      return <Building2 className={className} />;

    case 'commissioning':
      return <CheckCircle2 className={className} />;

    default:
      return <Zap className={className} />;
  }
};
