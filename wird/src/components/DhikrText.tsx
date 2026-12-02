import React from 'react';

interface DhikrTextProps {
  text: string;
  accentColor?: string;
  compact?: boolean;
}

const QURAN_HEADER_REGEX =
  /^(بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ|أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ)\s+(﴿[\s\S]*)$/;

function renderAyahTokens(input: string, accentColor?: string): React.ReactNode {
  const parts = input.split(/(۝[٠-٩]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('۝') && part.length > 1) {
      const digits = part.slice(1);
      return (
        <span
          key={idx}
          aria-label={`آية رقم ${digits}`}
          className="inline-flex items-center justify-center mx-1.5 align-middle rounded-full border font-numeric text-[0.56em] leading-none font-bold select-none"
          style={{
            minWidth: '1.75em',
            height: '1.75em',
            paddingInline: '0.35em',
            borderColor: accentColor || 'currentColor',
            color: accentColor || 'currentColor',
          }}
        >
          {digits}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Renders Arabic Dhikr and Quranic verses cleanly, using the Uthmani Mushaf font
 * (`Amiri Quran`) for Quranic verses, placing Basmala/Isti'adha on its own top line
 * above the verses, and converting numbered Ayah markers (`۝١`, `۝٢٥٥`) into medallions.
 */
export const DhikrText: React.FC<DhikrTextProps> = ({ text, accentColor, compact = false }) => {
  const isQuranic = text.includes('﴿') || text.includes('۝');
  const headerMatch = isQuranic ? text.match(QURAN_HEADER_REGEX) : null;

  if (headerMatch) {
    const [, openingLine, versesBody] = headerMatch;
    return (
      <>
        <span
          className={`block font-quran-uthmani opacity-90 ${
            compact ? 'text-[0.88em] leading-[1.85] mb-1' : 'text-[0.82em] leading-[1.95] mb-3.5'
          }`}
        >
          {openingLine}
        </span>
        <span className="block font-quran-uthmani">{renderAyahTokens(versesBody, accentColor)}</span>
      </>
    );
  }

  const rendered = renderAyahTokens(text, accentColor);

  if (isQuranic) {
    return <span className="font-quran-uthmani inline">{rendered}</span>;
  }

  return <>{rendered}</>;
};
