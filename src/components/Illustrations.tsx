import React from 'react';
import { motion } from 'motion/react';
import { PALETTE_SWATCHES } from '../design/tokens';

export const WIRD_ASSETS = {
  logoLight: '/assets/aistudio/Bold_WIRD_and_____Logo_f0f44247.webp',
  logoDark: '/assets/aistudio/WIRD_Bubble_Lettering_Logo_11a87a7e.webp',
  splashIcon: '/pwa-512x512.png',
  morningWindow: '/assets/aistudio/Watercolor_Sunlit_Meadow_60f19dd1.png',
  eveningWindow: '/assets/aistudio/Moonlit_Meadow_with_Charcoal_Border_45d34aa6.png',
};

export const WirdLogoMark: React.FC<{ className?: string }> = ({ className = 'h-12 w-auto' }) => (
  <>
    <img
      src={WIRD_ASSETS.logoLight}
      alt="وِرد"
      referrerPolicy="no-referrer"
      className={`object-contain select-none dark:hidden ${className}`}
    />
    <img
      src={WIRD_ASSETS.logoDark}
      alt="وِرد"
      referrerPolicy="no-referrer"
      className={`object-contain select-none hidden dark:block ${className}`}
    />
  </>
);

export const WirdNavLogoIcon: React.FC<{ color: string; className?: string }> = ({
  color,
  className = 'w-8 h-5',
}) => (
  <span
    aria-hidden="true"
    className={`inline-block shrink-0 transition-colors duration-200 ${className}`}
    style={{
      backgroundColor: color,
      WebkitMaskImage: `url('${WIRD_ASSETS.logoLight}')`,
      maskImage: `url('${WIRD_ASSETS.logoLight}')`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    }}
  />
);

export const WirdLoadingSplash: React.FC<{ visible: boolean; fading: boolean }> = ({
  visible,
  fading,
}) => {
  if (!visible) return null;

  return (
    <div
      aria-label="جاري تحميل وِرد"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: '#FBBDCF' }}
    >
      <img
        src={WIRD_ASSETS.splashIcon}
        alt="وِرد"
        referrerPolicy="no-referrer"
        className="w-full h-full max-w-md max-h-[100dvh] object-contain select-none"
      />
      <p
        className="absolute inset-x-4 text-center text-[13px] sm:text-sm font-medium font-arabic-display tracking-wide select-none"
        style={{
          color: '#D75678',
          bottom: 'max(1rem, env(safe-area-inset-bottom))',
        }}
      >
        تم التطوير بواسطة <span dir="ltr" className="font-semibold">Afnan Al Mutairi</span>
      </p>
    </div>
  );
};

export const MorningIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src={WIRD_ASSETS.morningWindow}
    alt="نافذة الصباح"
    width={1306}
    height={1204}
    loading="eager"
    decoding="sync"
    referrerPolicy="no-referrer"
    className={`w-full h-auto max-h-64 md:max-h-72 object-contain mx-auto select-none rounded-[22px] sm:rounded-3xl ${className}`}
  />
);

export const EveningIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src={WIRD_ASSETS.eveningWindow}
    alt="نافذة المساء"
    width={1282}
    height={1227}
    loading="eager"
    decoding="sync"
    referrerPolicy="no-referrer"
    className={`w-full h-auto max-h-64 md:max-h-72 object-contain mx-auto select-none rounded-[22px] sm:rounded-3xl ${className}`}
  />
);

export const DayNightWindowArtwork: React.FC<{
  activePeriod: 'morning' | 'evening';
  reducedMotion?: boolean;
}> = ({ activePeriod, reducedMotion = false }) => {
  const isMorning = activePeriod === 'morning';

  return (
    <div className="relative w-full aspect-[40/37] max-h-[290px] sm:max-h-[300px] md:max-h-80 mx-auto overflow-hidden rounded-[22px] sm:rounded-3xl">
      <img
        src={WIRD_ASSETS.morningWindow}
        alt="نافذة الصباح"
        width={1306}
        height={1204}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        aria-hidden={!isMorning}
        className={`absolute inset-0 w-full h-full object-contain rounded-[22px] sm:rounded-3xl select-none ${
          reducedMotion
            ? ''
            : 'transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${isMorning ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97] pointer-events-none'}`}
      />
      <img
        src={WIRD_ASSETS.eveningWindow}
        alt="نافذة المساء"
        width={1282}
        height={1227}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        aria-hidden={isMorning}
        className={`absolute inset-0 w-full h-full object-contain rounded-[22px] sm:rounded-3xl select-none ${
          reducedMotion
            ? ''
            : 'transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${!isMorning ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97] pointer-events-none'}`}
      />
    </div>
  );
};

const PAPER_SHAPES = [
  { w: 10, h: 18, radius: '2px' },
  { w: 14, h: 8, radius: '2px' },
  { w: 9, h: 9, radius: '2px' },
  { w: 7, h: 16, radius: '3px' },
];

// Deterministic colorful paper confetti pieces using the 36-swatch palette
const PAPER_PIECES = Array.from({ length: 64 }, (_, i) => {
  const swatch = PALETTE_SWATCHES[i % PALETTE_SWATCHES.length];
  const shape = PAPER_SHAPES[i % PAPER_SHAPES.length];
  // Distribute smoothly across full viewport width
  const leftPercent = ((i * 37 + 11) % 96) + 2;
  const driftX = ((i % 9) - 4) * 32;
  const startRotate = (i * 43) % 360;
  const endRotate = startRotate + (i % 2 === 0 ? 540 : -540);
  const delay = (i % 16) * 0.09;
  const duration = 2.9 + (i % 5) * 0.45;

  return {
    id: i,
    color: swatch.hex,
    w: shape.w,
    h: shape.h,
    radius: shape.radius,
    leftPercent,
    driftX,
    startRotate,
    endRotate,
    delay,
    duration,
  };
});

/**
 * Full-screen colorful paper confetti celebration scattering across the viewport.
 * Uses pure CSS transform tween animations (no multi-keyframe springs).
 */
export const PaperConfettiBurst: React.FC<{ reducedMotion?: boolean }> = ({ reducedMotion }) => {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-50"
    >
      {PAPER_PIECES.map((piece) => (
        <motion.span
          key={piece.id}
          style={{
            position: 'absolute',
            top: '-6vh',
            left: `${piece.leftPercent}%`,
            width: piece.w,
            height: piece.h,
            borderRadius: piece.radius,
            backgroundColor: piece.color,
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
          initial={{
            y: '-6vh',
            x: 0,
            rotate: piece.startRotate,
            scaleY: 1,
            opacity: 0,
          }}
          animate={{
            y: '112vh',
            x: [0, piece.driftX * 0.5, piece.driftX, piece.driftX * 0.65],
            rotate: piece.endRotate,
            scaleY: [1, 0.35, 1, 0.4, 1],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
