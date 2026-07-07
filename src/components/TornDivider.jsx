import React from 'react';

const TORN_PATH =
  'M0 22 L0 10 L20 16 L40 6 L60 18 L80 8 L100 14 L120 4 L140 16 L160 8 L180 18 L200 6 L220 14 L240 4 L260 16 L280 8 L300 18 L320 6 L340 14 L360 4 L380 16 L400 8 L420 18 L440 6 L460 14 L480 4 L500 16 L520 8 L540 18 L560 6 L580 14 L600 4 L620 16 L640 8 L660 18 L680 6 L700 14 L720 4 L740 16 L760 8 L780 18 L800 6 L820 14 L840 4 L860 16 L880 8 L900 18 L920 6 L940 14 L960 4 L980 16 L1000 8 L1020 18 L1040 6 L1060 14 L1080 4 L1100 16 L1120 8 L1140 18 L1160 6 L1180 14 L1200 4 L1200 22 Z';

export const TornDivider = React.memo(function TornDivider({ flip = false }) {
  return (
    <svg
      className={`torn-divider${flip ? ' flip' : ''}`}
      viewBox="0 0 1200 22"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={TORN_PATH} fill="var(--paper)" />
    </svg>
  );
});
