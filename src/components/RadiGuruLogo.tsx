import React from 'react';

interface RadiGuruLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  className?: string;
}

export function RadiGuruLogo({ 
  size = 'medium', 
  showText = true, 
  className = '' 
}: RadiGuruLogoProps) {
  
  const sizeMap = {
    small: { logo: 40, text: 16 },
    medium: { logo: 60, text: 24 },
    large: { logo: 80, text: 32 }
  };

  const sizes = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Image */}
      <div className="relative">
        <img 
          src="https://cdn.builder.io/api/v1/image/assets%2Fd9b2150ddaec47748fcd5ad9742c07f9%2F4345e3ef847c4e56bfff4a7d347ef97f?format=webp&width=800"
          alt="Radiguru Logo"
          style={{ width: sizes.logo, height: sizes.logo }}
          className="object-contain"
        />
      </div>

      {/* Text */}
      {showText && (
        <div>
          <h1 
            style={{ fontSize: sizes.text }}
            className="font-bold text-slate-900 tracking-tight"
          >
            Radiguru
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Healthcare Professional Network
          </p>
        </div>
      )}
    </div>
  );
}

// Standalone logo only
export function RadiGuruLogoOnly({ 
  size = 'medium',
  className = '' 
}: Omit<RadiGuruLogoProps, 'showText'>) {
  return <RadiGuruLogo size={size} showText={false} className={className} />;
}

// Standalone text only
export function RadiGuruText({ 
  size = 'medium',
  className = '' 
}: Omit<RadiGuruLogoProps, 'showText'>) {
  const sizeMap = {
    small: { text: 16 },
    medium: { text: 24 },
    large: { text: 32 }
  };

  const sizes = sizeMap[size];

  return (
    <div className={className}>
      <h1 
        style={{ fontSize: sizes.text }}
        className="font-bold text-slate-900 tracking-tight"
      >
        Radiguru
      </h1>
      <p className="text-xs text-slate-500 font-medium">
        Healthcare Professional Network
      </p>
    </div>
  );
}

export default RadiGuruLogo;
