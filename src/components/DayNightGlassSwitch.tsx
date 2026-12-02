import React from 'react';
import { motion } from 'motion/react';

interface DayNightGlassSwitchProps {
  isDark: boolean;
  reducedMotion?: boolean;
  onToggle: (nextPeriod: 'morning' | 'evening') => void;
  size?: 'md' | 'sm';
}

const SUN_BURST_POINTS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI) / 12 - Math.PI / 2;
  const r = i % 2 === 0 ? 11.8 : 8.9;
  const x = (16 + r * Math.cos(angle)).toFixed(2);
  const y = (16 + r * Math.sin(angle)).toFixed(2);
  return `${x},${y}`;
}).join(' ');

export const DayNightGlassSwitch: React.FC<DayNightGlassSwitchProps> = ({
  isDark,
  reducedMotion = false,
  onToggle,
  size = 'md',
}) => {
  const dims =
    size === 'sm'
      ? { w: 70, h: 34, pad: 3, orb: 28, travel: 36, iconSize: 20 }
      : { w: 82, h: 40, pad: 3, orb: 34, travel: 42, iconSize: 24 };

  const springTransition = reducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.78 };

  const morphTransition = reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.button
      type="button"
      dir="ltr"
      role="switch"
      aria-checked={isDark}
      aria-label={
        isDark
          ? 'الوضع الليلي مفعّل — اضغط للانتقال إلى الصباح'
          : 'وضع الصباح مفعّل — اضغط للانتقال إلى المساء'
      }
      title={isDark ? 'التبديل إلى الصباح' : 'التبديل إلى المساء'}
      onClick={() => onToggle(isDark ? 'morning' : 'evening')}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      className="relative inline-flex items-center rounded-full select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4D6FF4] shrink-0 overflow-hidden"
      style={{
        width: dims.w,
        height: dims.h,
        padding: dims.pad,
        backgroundColor: isDark ? '#11226B' : '#F1F3F7',
        border: isDark
          ? '1px solid rgba(165, 190, 255, 0.24)'
          : '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: isDark
          ? 'inset 0 2px 6px rgba(3, 8, 32, 0.72), inset 0 -1px 2px rgba(145, 175, 255, 0.16), 0 4px 14px rgba(10, 20, 68, 0.35)'
          : 'inset 0 2px 5px rgba(15, 23, 42, 0.09), inset 0 -1px 2px rgba(255, 255, 255, 0.9), 0 2px 8px rgba(0, 0, 0, 0.05)',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      }}
    >
      {/* Subtle iOS 26 Liquid-Glass Top Rim Specular Sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-[1px] h-[38%] rounded-full"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, transparent 100%)',
        }}
      />

      {/* Sliding Apple Liquid-Glass Circle Thumb */}
      <motion.div
        aria-hidden="true"
        animate={{ x: isDark ? dims.travel : 0 }}
        transition={springTransition}
        whileTap={reducedMotion ? undefined : { scaleX: 1.08, scaleY: 0.96 }}
        className="relative z-10 rounded-full flex items-center justify-center overflow-hidden"
        style={{
          width: dims.orb,
          height: dims.orb,
          backgroundColor: isDark ? '#1C328C' : '#FFFFFF',
          border: isDark
            ? '1px solid rgba(255, 255, 255, 0.22)'
            : '1px solid rgba(255, 255, 255, 0.95)',
          boxShadow: isDark
            ? '0 3px 10px rgba(0, 4, 24, 0.55), inset 0 1.5px 2px rgba(255, 255, 255, 0.24), inset 0 -1px 2px rgba(8, 18, 64, 0.4)'
            : '0 3px 10px rgba(15, 23, 42, 0.14), 0 1px 3px rgba(15, 23, 42, 0.08), inset 0 1.5px 2px rgba(255, 255, 255, 1)',
          transition: 'background-color 0.32s ease, border-color 0.32s ease, box-shadow 0.32s ease',
        }}
      >
        {/* Subtle Glass Dome Highlight */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 55%)'
              : 'linear-gradient(180deg, rgba(255,255,255,0.7) 0%, transparent 55%)',
          }}
        />

        {/* Sun Vector (Morning) */}
        <motion.svg
          width={dims.iconSize}
          height={dims.iconSize}
          viewBox="0 0 32 32"
          fill="none"
          className="absolute"
          animate={{
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.55 : 1,
            rotate: isDark ? 65 : 0,
          }}
          transition={morphTransition}
        >
          <polygon points={SUN_BURST_POINTS} fill="#FFC700" />
          <circle cx="16" cy="16" r="7.5" fill="#FFEC7A" />
        </motion.svg>

        {/* Crescent Moon & 4-Point Sparkle Stars (Evening) */}
        <motion.svg
          width={dims.iconSize}
          height={dims.iconSize}
          viewBox="0 0 32 32"
          fill="none"
          className="absolute"
          animate={{
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0.55,
            rotate: isDark ? 0 : -65,
          }}
          transition={morphTransition}
        >
          {/* Crisp white crescent moon */}
          <path
            d="M20.2 8.2C14.7 8.2 10.2 12.7 10.2 18.2C10.2 23.7 14.7 28.2 20.2 28.2C21.6 28.2 22.9 27.9 24.1 27.4C20.5 26.4 17.8 22.7 17.8 18.2C17.8 13.7 20.5 10 24.1 9C22.9 8.5 21.6 8.2 20.2 8.2Z"
            fill="#FFFFFF"
            transform="translate(-1.5 -2.2)"
          />
          {/* Main sparkle star inside crescent curve */}
          <path
            d="M23.5 11.5L24.4 14.4L27.3 15.3L24.4 16.2L23.5 19.1L22.6 16.2L19.7 15.3L22.6 14.4L23.5 11.5Z"
            fill="#FFFFFF"
          />
          {/* Small top star */}
          <path
            d="M15.5 4.2L16.1 6.1L18 6.7L16.1 7.3L15.5 9.2L14.9 7.3L13 6.7L14.9 6.1L15.5 4.2Z"
            fill="#FFEFA6"
          />
          {/* Small left star */}
          <path
            d="M6.8 13.8L7.3 15.3L8.8 15.8L7.3 16.3L6.8 17.8L6.3 16.3L4.8 15.8L6.3 15.3L6.8 13.8Z"
            fill="#FFFFFF"
          />
          {/* Small bottom star */}
          <path
            d="M15.5 23.6L16 25.2L17.6 25.7L16 26.2L15.5 27.8L15 26.2L13.4 25.7L15 25.2L15.5 23.6Z"
            fill="#FFEFA6"
          />
          {/* Small right star */}
          <path
            d="M27.2 19.2L27.6 20.4L28.8 20.8L27.6 21.2L27.2 22.4L26.8 21.2L25.6 20.8L26.8 20.4L27.2 19.2Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      </motion.div>
    </motion.button>
  );
};
