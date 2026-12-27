import React from 'react';

interface MonogramLogoProps {
  className?: string;
  inverted?: boolean;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  className = 'h-7 w-auto',
  inverted = false,
}) => {
  const fill = inverted ? 'var(--brand-fg)' : 'var(--brand)';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 88 36"
      className={className}
      aria-label="KD. monogram"
      role="img"
    >
      {/* K — pixel-stepped */}
      <rect x="0" y="2" width="6" height="32" fill={fill} />
      <rect x="6" y="15" width="6" height="6" fill={fill} />
      <rect x="12" y="9" width="6" height="6" fill={fill} />
      <rect x="18" y="2" width="6" height="7" fill={fill} />
      <rect x="12" y="21" width="6" height="6" fill={fill} />
      <rect x="18" y="27" width="6" height="7" fill={fill} />

      {/* D — pixel-stepped */}
      <rect x="34" y="2" width="6" height="32" fill={fill} />
      <rect x="40" y="2" width="12" height="6" fill={fill} />
      <rect x="40" y="28" width="12" height="6" fill={fill} />
      <rect x="52" y="8" width="6" height="20" fill={fill} />

      {/* . — square pixel dot */}
      <rect x="66" y="26" width="8" height="8" fill={fill} />
      {/* subtle electric mint signal step */}
      <rect
        x="78"
        y="26"
        width="4"
        height="4"
        fill={inverted ? 'var(--accent-signal-dark)' : 'var(--accent-signal)'}
      />
    </svg>
  );
};
