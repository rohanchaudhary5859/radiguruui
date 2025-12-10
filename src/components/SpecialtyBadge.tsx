import { Stethoscope, Brain, Heart, Baby, Syringe, Eye } from 'lucide-react';

interface SpecialtyBadgeProps {
  specialty: string;
  variant?: 'default' | 'highlight';
}

export function SpecialtyBadge({ specialty, variant = 'default' }: SpecialtyBadgeProps) {
  const specialtyConfig: Record<string, { icon: any; color: string; bg: string }> = {
    Cardiology: { icon: Heart, color: 'text-red-500', bg: 'bg-red-100' },
    Neurology: { icon: Brain, color: 'text-blue-500', bg: 'bg-blue-100' },
    Pediatrics: { icon: Baby, color: 'text-green-500', bg: 'bg-green-100' },
    Surgery: { icon: Syringe, color: 'text-pink-500', bg: 'bg-pink-100' },
    'General Practice': { icon: Stethoscope, color: 'text-indigo-500', bg: 'bg-indigo-100' },
    Dermatology: { icon: Eye, color: 'text-teal-500', bg: 'bg-teal-100' },
  };

  const config = specialtyConfig[specialty] || specialtyConfig['General Practice'];
  const Icon = config.icon;

  if (variant === 'highlight') {
    return (
      <div
        className={`${config.bg} ${config.color} flex items-center gap-2 px-4 py-2 rounded-full shadow-sm transition-transform transform hover:scale-105 hover:shadow-md`}
      >
        <Icon className="w-5 h-5" />
        <span className="text-sm font-medium">{specialty}</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors">
      <Icon className="w-4 h-4" />
      <span className="text-xs font-medium">{specialty}</span>
    </div>
  );
}
