import React from 'react';
import {
  Heart,
  BookOpen,
  Bell,
  Download,
  CheckCircle2,
  ChevronLeft,
} from 'lucide-react';
import { DayNightWindowArtwork } from './Illustrations';
import { DayNightGlassSwitch } from './DayNightGlassSwitch';
import type { SessionProgress } from '../lib/storage';
import { getAdhkarByPeriod } from '../data/adhkar';
import { getSwatchForCard } from '../design/tokens';

function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.5;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export type AppRoute =
  | 'home'
  | 'morning'
  | 'evening'
  | 'favorites'
  | 'library'
  | 'history'
  | 'notifications'
  | 'install'
  | 'settings';

interface HomeViewProps {
  isDark: boolean;
  reducedMotion: boolean;
  morningSession: SessionProgress | null;
  eveningSession: SessionProgress | null;
  favoritesCount: number;
  historyCount: number;
  onNavigate: (route: AppRoute) => void;
  onSwitchPeriodMode: (period: 'morning' | 'evening') => void;
  onOpenCompletion?: (period: 'morning' | 'evening') => void;
  isInstalled: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  isDark,
  reducedMotion,
  morningSession,
  eveningSession,
  favoritesCount,
  onNavigate,
  onSwitchPeriodMode,
  onOpenCompletion,
  isInstalled,
}) => {
  // Light mode = Morning Adhkar ONLY; Dark/Night mode = Evening Adhkar ONLY
  const activePeriod: 'morning' | 'evening' = isDark ? 'evening' : 'morning';
  const activeSession = isDark ? eveningSession : morningSession;
  const periodItems = React.useMemo(() => getAdhkarByPeriod(activePeriod), [activePeriod]);
  const totalCount = periodItems.length;
  const completedCount = activeSession?.completedIds.length || 0;
  const isDone = Boolean(activeSession?.isCompleted);
  const progressRatio = Math.min(1, completedCount / Math.max(1, totalCount));

  const cardsGradient = React.useMemo(() => {
    const stops = periodItems
      .map((_, idx) => getSwatchForCard(idx, activePeriod).hex)
      .filter((hex) => getHexLuminance(hex) <= 0.85);
    return `linear-gradient(to left, ${stops.join(', ')})`;
  }, [activePeriod, periodItems]);

  const formattedArabicDate = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  const appleRows: Array<{
    route: AppRoute;
    title: string;
    detail: string;
    icon: React.ReactNode;
    accentBg: string;
    accentFg: string;
  }> = [
    {
      route: 'favorites',
      title: 'المفضلة',
      detail: favoritesCount > 0 ? `${favoritesCount}` : 'فارغة',
      icon: <Heart className="w-4 h-4" />,
      accentBg: '#FF5099', // snapdragon
      accentFg: '#FFFFFF',
    },
    {
      route: 'library',
      title: 'جميع الأذكار',
      detail: 'تصفح وبحث',
      icon: <BookOpen className="w-4 h-4" />,
      accentBg: '#54ADD4', // atlantic blue
      accentFg: '#FFFFFF',
    },
    {
      route: 'notifications',
      title: 'التنبيهات',
      detail: 'مواعيد التذكير',
      icon: <Bell className="w-4 h-4" />,
      accentBg: '#4D6FF4', // blueberry
      accentFg: '#FFFFFF',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-7 md:space-y-8 pb-6 sm:pb-12">
      {/* Apple Large Title Header + Morning/Night Mode Switch (single balanced row on iPhone) */}
      <section className="flex items-center justify-between gap-3 pt-0.5 sm:pt-2">
        <div className="space-y-0.5 sm:space-y-1 min-w-0">
          <p className="text-[11px] sm:text-xs font-medium text-[#6E6E73] dark:text-[#98989D] truncate">
            {formattedArabicDate}
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-arabic-display tracking-tight text-black dark:text-white leading-tight">
            {activePeriod === 'morning' ? 'صباح الخير' : 'مساء السكينة'}
          </h1>
        </div>

        {/* Animated Liquid-Glass Day/Night Switch: Morning (Sun/Sky) vs Evening (Moon/Stars) */}
        <div className="shrink-0 flex items-center">
          <DayNightGlassSwitch
            isDark={isDark}
            reducedMotion={reducedMotion}
            onToggle={onSwitchPeriodMode}
          />
        </div>
      </section>

      {/* Single Focused Hero Card for Active Mode ONLY (Morning in Light, Evening in Dark) */}
      <section className="space-y-2.5 sm:space-y-3">
        <button
          type="button"
          onClick={() => onNavigate(activePeriod)}
          className="group w-full text-right rounded-[24px] sm:rounded-[30px] md:rounded-[34px] p-4 sm:p-6 md:p-9 bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] shadow-card-apple transition-transform active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 md:gap-6 items-center">
            <div className="md:col-span-6 space-y-2 sm:space-y-3.5 md:space-y-4">
              <div className="text-[11px] sm:text-xs font-medium text-[#6E6E73] dark:text-[#98989D] flex items-center">
                <span className="font-numeric">{totalCount} ذكراً من حصن المسلم</span>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-arabic-display text-black dark:text-white leading-snug">
                {activePeriod === 'morning' ? 'أذكار الصباح' : 'أذكار المساء'}
              </h2>

              <p className="text-xs sm:text-sm text-[#3A3A3C] dark:text-[#AEAEB2] leading-relaxed">
                {activePeriod === 'morning'
                  ? 'بذكر الله يطمئنّ الصباح؛ حصنٌ يقيك، وبركةٌ ترافق خطاك، ونورٌ يبدأ به يومك.'
                  : 'حين يُختم المساء بالذكر؛ يستريح القلب من عناء اليوم، ويبيت في كنف الله وحفظه.'}
              </p>

              {/* Progress Track using the exact Adhkar Cards Pastel Colors */}
              <div className="space-y-1.5 sm:space-y-2 pt-0.5 sm:pt-1">
                <div className="h-1.5 sm:h-2 rounded-full overflow-hidden bg-black/[0.07] dark:bg-white/[0.1] flex">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.round(progressRatio * 100)}%`,
                      backgroundImage: cardsGradient,
                      backgroundSize: `${progressRatio > 0 ? Math.round(100 / progressRatio) : 100}% 100%`,
                      backgroundPosition: 'right center',
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] sm:text-xs gap-2">
                  {isDone ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-black dark:text-white min-w-0 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" style={{ color: '#81BC00' }} />
                      <span className="truncate">ما شاء الله! أتممت الورد في حفظ الله</span>
                    </span>
                  ) : (
                    <span className="text-[#6E6E73] dark:text-[#98989D] font-numeric">
                      {completedCount > 0 ? `أُنجز ${completedCount} من ${totalCount}` : 'جاهز للبداية'}
                    </span>
                  )}
                  <span className="font-semibold text-black dark:text-white inline-flex items-center gap-0.5 sm:gap-1 shrink-0 group-hover:-translate-x-1 transition-transform">
                    <span>{completedCount > 0 && !isDone ? 'متابعة' : isDone ? 'قراءة مجدداً' : 'ابدأ الآن'}</span>
                    <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Attached Open Window Illustration (both mounted & pre-decoded for instant toggle) */}
            <div className="md:col-span-6 flex items-center justify-center">
              <div className="w-full rounded-[18px] sm:rounded-3xl p-2 sm:p-3 bg-white dark:bg-[#141416] border border-black/[0.05] dark:border-white/[0.08]">
                <DayNightWindowArtwork activePeriod={activePeriod} reducedMotion={reducedMotion} />
              </div>
            </div>
          </div>
        </button>

        {isDone && onOpenCompletion && (
          <button
            type="button"
            onClick={() => onOpenCompletion(activePeriod)}
            className="w-full min-h-[40px] sm:min-h-[44px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.12] text-black dark:text-white hover:opacity-85 transition-opacity cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" style={{ color: '#81BC00' }} />
            <span>عرض تهنئة إتمام الورد</span>
          </button>
        )}
      </section>

      {/* Apple Inset Grouped List Navigation */}
      <section className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.07] dark:border-white/[0.1] divide-y divide-black/[0.07] dark:divide-white/[0.08]">
        {appleRows.map((row) => (
          <button
            key={row.route}
            type="button"
            onClick={() => onNavigate(row.route)}
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3.5 min-h-[48px] sm:min-h-[56px] flex items-center justify-between gap-3 sm:gap-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer text-right"
          >
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <span
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: row.accentBg, color: row.accentFg }}
              >
                {row.icon}
              </span>
              <span className="text-[13px] sm:text-sm font-semibold text-black dark:text-white truncate">
                {row.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] shrink-0">
              <span className="font-numeric">{row.detail}</span>
              <ChevronLeft className="w-4 h-4 opacity-60" />
            </div>
          </button>
        ))}

        {!isInstalled && (
          <button
            type="button"
            onClick={() => onNavigate('install')}
            className="w-full px-4 sm:px-5 py-2.5 sm:py-3.5 min-h-[48px] sm:min-h-[56px] flex items-center justify-between gap-3 sm:gap-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer text-right"
          >
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <span
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 bg-black text-white dark:bg-white dark:text-black"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="text-[13px] sm:text-sm font-semibold text-black dark:text-white truncate">
                تثبيت التطبيق على جهازك
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] shrink-0">
              <span className="hidden sm:inline">iPhone · Android · Mac</span>
              <span className="sm:hidden">iOS · Android</span>
              <ChevronLeft className="w-4 h-4 opacity-60" />
            </div>
          </button>
        )}
      </section>
    </div>
  );
};
