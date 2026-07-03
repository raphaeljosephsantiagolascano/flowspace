import React from 'react';
import Svg, { Rect, Circle, Path } from 'react-native-svg';

/** The three onboarding illustrations, ported from the design (100x100 viewBox). */
export function OnboardingArt({ index, size = 150 }: { index: number; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {index === 0 ? (
        <>
          <Rect x={14} y={20} width={34} height={26} rx={6} fill="#fff" />
          <Rect x={54} y={20} width={32} height={26} rx={6} fill="#fff" opacity={0.85} />
          <Rect x={14} y={54} width={32} height={26} rx={6} fill="#fff" opacity={0.85} />
          <Rect x={52} y={54} width={34} height={26} rx={6} fill="#fff" />
          <Rect x={20} y={27} width={16} height={4} rx={2} fill="#5B57E0" />
          <Rect x={20} y={35} width={22} height={3} rx={1.5} fill="#C9C7E8" />
          <Circle cx={63} cy={33} r={7} fill="#12A594" />
          <Rect x={20} y={61} width={16} height={4} rx={2} fill="#D98A2B" />
          <Rect x={58} y={61} width={20} height={4} rx={2} fill="#DE6E8C" />
        </>
      ) : index === 1 ? (
        <>
          <Circle cx={36} cy={40} r={14} fill="#fff" />
          <Circle cx={36} cy={35} r={5} fill="#5B57E0" />
          <Path d="M28 48a8 8 0 0 1 16 0" fill="#5B57E0" />
          <Circle cx={64} cy={52} r={12} fill="#fff" opacity={0.9} />
          <Circle cx={64} cy={48} r={4.2} fill="#12A594" />
          <Path d="M57 58a7 7 0 0 1 14 0" fill="#12A594" />
          <Path d="M46 40 L54 50" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        </>
      ) : (
        <>
          <Rect x={38} y={38} width={24} height={24} rx={7} fill="#fff" />
          <Path d="M50 44v12M44 50h12" stroke="#5B57E0" strokeWidth={3.4} strokeLinecap="round" />
          <Circle cx={24} cy={26} r={9} fill="#12A594" />
          <Circle cx={76} cy={26} r={9} fill="#D98A2B" />
          <Circle cx={24} cy={74} r={9} fill="#DE6E8C" />
          <Circle cx={76} cy={74} r={9} fill="#3B9EDB" />
          <Path d="M31 31 43 43M69 31 57 43M31 69 43 57M69 69 57 57" stroke="#fff" strokeWidth={2.4} opacity={0.5} strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}
