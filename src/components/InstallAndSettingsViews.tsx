import React from 'react';
import {
  ArrowRight,
  Download,
  Smartphone,
  Laptop,
  Sun,
  Moon,
  WifiOff,
  Wifi,
  Bell,
  ChevronLeft,
  Vibrate,
  BookOpen,
  HardDriveDownload,
  Check,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { PALETTE_SWATCHES } from '../design/tokens';
import type { FontSizeScale, UserPreferencesState } from '../lib/storage';
import { useOfflineCapability, usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';
import { DayNightGlassSwitch } from './DayNightGlassSwitch';

interface AppleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  activeColor?: string;
}

const AppleSwitch: React.FC<AppleSwitchProps> = ({
  checked,
  onChange,
  ariaLabel,
  activeColor = '#81BC00',
}) => (
  <button
    type="button"
    dir="ltr"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={() => onChange(!checked)}
    className="relative inline-flex items-center justify-start w-12 h-7 rounded-full p-0.5 transition-colors duration-200 shrink-0 cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2"
    style={{
      backgroundColor: checked ? activeColor : 'rgba(120, 120, 128, 0.28)',
    }}
  >
    <span
      aria-hidden="true"
      className="w-6 h-6 rounded-full bg-white shadow-sm transition-transform duration-200"
      style={{
        transform: checked ? 'translateX(20px)' : 'translateX(0px)',
      }}
    />
  </button>
);

interface InstallGuideViewProps {
  isDark: boolean;
  onBackHome: () => void;
}

export const InstallGuideView: React.FC<InstallGuideViewProps> = ({ isDark, onBackHome }) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 pb-8 sm:pb-12">
      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[36px] sm:min-h-[42px] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.1] shrink-0 cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>الرئيسية</span>
        </button>
        <h1 className="text-base sm:text-2xl font-bold font-arabic-display truncate text-center">
          دليل تثبيت تطبيق وِرد
        </h1>
        <span className="text-[11px] sm:text-xs font-semibold text-[#6E6E73] dark:text-[#98989D] shrink-0">PWA</span>
      </div>

      <section className="rounded-[22px] sm:rounded-3xl p-4 sm:p-6 border border-black/[0.08] dark:border-white/[0.1] bg-[#F5F5F7] dark:bg-[#1C1C1E] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 overflow-hidden">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl border border-black/[0.08] dark:border-white/[0.12] flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
            <img
              src="/pwa-192x192.png"
              alt="أيقونة تطبيق وِرد"
              className="w-full h-full object-cover select-none"
            />
          </div>
          <div className="space-y-0.5 sm:space-y-1 min-w-0">
            <h2 className="text-sm sm:text-base font-bold font-arabic-display leading-snug">
              {isInstalled
                ? 'تطبيق وِرد يعمل الآن كتطبيق مستقل مثبت ✓'
                : 'ثبّت وِرد على جهازك للفتح الفوري والعمل دون إنترنت'}
            </h2>
            <p className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
              يعمل التطبيق في نافذة مستقلة (Standalone) بأيقونة وِرد الرسمية ويدعم القراءة بدون اتصال وتلقي الإشعارات.
            </p>
          </div>
        </div>

        {!isInstalled && isInstallable && (
          <button
            type="button"
            onClick={install}
            className="min-h-[40px] sm:min-h-[44px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>تثبيت التطبيق الآن</span>
          </button>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        <article
          className="rounded-[22px] sm:rounded-3xl p-4 sm:p-6 border space-y-2.5 sm:space-y-3 overflow-hidden"
          style={{
            backgroundColor: PALETTE_SWATCHES[2].surfaceLight,
            borderColor: PALETTE_SWATCHES[2].borderLight,
            color: PALETTE_SWATCHES[2].inkLight,
          }}
        >
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base font-arabic-display">
            <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>iPhone و iPad (Safari)</span>
          </div>
          <ol className="text-[11px] sm:text-xs space-y-1.5 sm:space-y-2 list-decimal list-inside leading-relaxed opacity-90">
            <li>افتح موقع وِرد عبر متصفح Safari.</li>
            <li>اضغط على زر المشاركة (Share) في شريط Safari.</li>
            <li>اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</li>
            <li>أكّد اسم التطبيق (وِرد) واضغط إضافة.</li>
            <li>افتح وِرد من أيقونته الجديدة لتفعيل الإشعارات والعمل بدون إنترنت.</li>
          </ol>
        </article>

        <article
          className="rounded-[22px] sm:rounded-3xl p-4 sm:p-6 border space-y-2.5 sm:space-y-3 overflow-hidden"
          style={{
            backgroundColor: PALETTE_SWATCHES[5].surfaceLight,
            borderColor: PALETTE_SWATCHES[5].borderLight,
            color: PALETTE_SWATCHES[5].inkLight,
          }}
        >
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base font-arabic-display">
            <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>Android (Chrome)</span>
          </div>
          <ol className="text-[11px] sm:text-xs space-y-1.5 sm:space-y-2 list-decimal list-inside leading-relaxed opacity-90">
            <li>افتح وِرد عبر متصفح Google Chrome.</li>
            <li>اضغط على زر «تثبيت التطبيق الآن» أو من قائمة ⋮ في المتصفح.</li>
            <li>اختر «تثبيت التطبيق» (Install App).</li>
            <li>افتح وِرد من أيقونة التطبيق المثبت.</li>
          </ol>
        </article>

        <article
          className="rounded-[22px] sm:rounded-3xl p-4 sm:p-6 border space-y-2.5 sm:space-y-3 overflow-hidden"
          style={{
            backgroundColor: PALETTE_SWATCHES[1].surfaceLight,
            borderColor: PALETTE_SWATCHES[1].borderLight,
            color: PALETTE_SWATCHES[1].inkLight,
          }}
        >
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base font-arabic-display">
            <Laptop className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>macOS (Safari و Chrome)</span>
          </div>
          <ol className="text-[11px] sm:text-xs space-y-1.5 sm:space-y-2 list-decimal list-inside leading-relaxed opacity-90">
            <li>في Safari على macOS Sonoma فأحدث: من قائمة ملف ← «إضافة إلى Dock».</li>
            <li>في Chrome: اضغط أيقونة التثبيت في شريط العنوان.</li>
            <li>يدعم Safari و Chrome على macOS إشعارات الويب الدفعية.</li>
          </ol>
        </article>
      </div>
    </div>
  );
};

interface SettingsViewProps {
  prefs: UserPreferencesState;
  isDark: boolean;
  user: User | null;
  onUpdatePrefs: (patch: Partial<UserPreferencesState>) => void;
  onGoogleSignIn: () => Promise<void>;
  onGoogleSignOut: () => Promise<void>;
  onOpenNotifications: () => void;
  onOpenInstallGuide: () => void;
  onBackHome: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  prefs,
  isDark,
  onUpdatePrefs,
  onOpenNotifications,
  onOpenInstallGuide,
  onBackHome,
}) => {
  const isOnline = useOnlineStatus();
  const { swReady, cachedCount, warming, warmOfflineCache } = useOfflineCapability();
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [savedOfflineNotice, setSavedOfflineNotice] = React.useState(false);

  const handleSaveOffline = async () => {
    const ok = await warmOfflineCache();
    if (ok) {
      setSavedOfflineNotice(true);
      window.setTimeout(() => setSavedOfflineNotice(false), 3000);
    }
  };

  const isOfflineReady = swReady && cachedCount > 0;

  return (
    <div className="max-w-3xl mx-auto min-h-[calc(100dvh-10.5rem)] md:min-h-[calc(100dvh-9rem)] flex flex-col pb-2 sm:pb-4">
      <div className="space-y-4 sm:space-y-6">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[36px] sm:min-h-[42px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.1] shrink-0 cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>الرئيسية</span>
        </button>

        <h1 className="text-base sm:text-2xl font-bold font-arabic-display truncate text-center">
          الإعدادات
        </h1>

        <div className="min-h-[30px] sm:min-h-[34px] px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5 text-[11px] sm:text-xs font-medium bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.08] text-[#6E6E73] dark:text-[#98989D] shrink-0">
          {isOnline ? (
            <Wifi className="w-3.5 h-3.5 shrink-0 text-[#81BC00]" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 shrink-0 text-[#F0774F]" />
          )}
          <span className="whitespace-nowrap">{isOnline ? 'متصل' : 'دون اتصال'}</span>
        </div>
      </div>

      {/* Section 1: Reading & Display Settings (Apple Grouped Card) */}
      <section className="rounded-[22px] sm:rounded-[32px] border border-black/[0.08] dark:border-white/[0.1] bg-[#F5F5F7] dark:bg-[#1C1C1E] overflow-hidden divide-y divide-black/[0.07] dark:divide-white/[0.08]">
        {/* Theme Mode */}
        <div className="p-3.5 sm:p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isDark ? '#4D6FF4' : '#FFAF22',
                color: '#FFFFFF',
              }}
            >
              {isDark ? <Moon className="w-4 h-4 shrink-0" /> : <Sun className="w-4 h-4 shrink-0" />}
            </span>
            <div className="min-w-0">
              <div className="font-semibold text-[13px] sm:text-sm">الوضع الصباحي والليلي</div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] leading-snug">
                الصباح لأذكار الصباح والليلي للمساء
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <DayNightGlassSwitch
              isDark={isDark}
              reducedMotion={prefs.reducedMotion}
              size="sm"
              onToggle={(period) => onUpdatePrefs({ theme: period === 'evening' ? 'dark' : 'light' })}
            />
          </div>
        </div>

        {/* Arabic Font Size */}
        <div className="p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#54ADD4', color: '#FFFFFF' }}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
            </span>
            <div className="min-w-0">
              <div className="font-semibold text-[13px] sm:text-sm">حجم الخط العربي</div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] leading-snug">
                خط ثمانية سيرف (Thmanyah Serif) للنصوص والآيات
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl sm:rounded-2xl bg-white dark:bg-black border border-black/[0.06] dark:border-white/[0.1] w-full sm:w-auto shrink-0">
            {(
              [
                { id: 'sm', label: 'صغير' },
                { id: 'md', label: 'متوسط' },
                { id: 'lg', label: 'كبير' },
                { id: 'xl', label: 'عريض' },
              ] as Array<{ id: FontSizeScale; label: string }>
            ).map((sz) => (
              <button
                key={sz.id}
                type="button"
                onClick={() => onUpdatePrefs({ fontSize: sz.id })}
                className={`min-h-[34px] sm:min-h-[38px] px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold flex items-center justify-center whitespace-nowrap transition-colors cursor-pointer ${
                  prefs.fontSize === sz.id
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-[#6E6E73] dark:text-[#98989D]'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </div>

        {/* Toggle Row 1: Haptics */}
        <div className="px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[50px] sm:min-h-[58px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#FF5099', color: '#FFFFFF' }}
            >
              <Vibrate className="w-4 h-4 shrink-0" />
            </span>
            <span className="text-[13px] sm:text-sm font-semibold truncate">الاهتزاز عند العدّ</span>
          </div>
          <AppleSwitch
            checked={prefs.hapticsEnabled}
            onChange={(val) => onUpdatePrefs({ hapticsEnabled: val })}
            ariaLabel="الاهتزاز عند العدّ"
            activeColor="#FF5099"
          />
        </div>
      </section>

      {/* Section 2: Quick Navigation Rows (Offline, Notifications & Install Guide) */}
      <section className="rounded-[22px] sm:rounded-[32px] border border-black/[0.08] dark:border-white/[0.1] bg-[#F5F5F7] dark:bg-[#1C1C1E] overflow-hidden divide-y divide-black/[0.07] dark:divide-white/[0.08]">
        <button
          type="button"
          disabled={warming || !isOnline}
          onClick={handleSaveOffline}
          className="w-full px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[52px] sm:min-h-[58px] flex items-center justify-between gap-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer disabled:cursor-default text-right"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#81BC00', color: '#FFFFFF' }}
            >
              {savedOfflineNotice ? (
                <Check className="w-4 h-4 shrink-0" />
              ) : (
                <HardDriveDownload className="w-4 h-4 shrink-0" />
              )}
            </span>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-sm font-semibold truncate">العمل بدون إنترنت</div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] truncate">
                {warming
                  ? 'جاري حفظ الأذكار والخطوط والصور...'
                  : savedOfflineNotice
                  ? 'تم الحفظ بنجاح — جاهز للقراءة دون نت'
                  : isOfflineReady
                  ? 'جاهز للعمل بدون إنترنت · اضغط لتحديث النسخة'
                  : 'اضغط لحفظ جميع الأذكار على جهازك'}
              </div>
            </div>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.1] text-black dark:text-white shrink-0">
            {warming ? 'جاري...' : isOfflineReady ? 'محفوظ ✓' : 'حفظ'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          className="w-full px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[52px] sm:min-h-[58px] flex items-center justify-between gap-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer text-right"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: '#4D6FF4', color: '#FFFFFF' }}
            >
              <Bell className="w-4 h-4 shrink-0" />
            </span>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-sm font-semibold truncate">إعدادات التنبيهات</div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] truncate">
                مواعيد أذكار الصباح والمساء وساعات الهدوء
              </div>
            </div>
          </div>
          <ChevronLeft className="w-4 h-4 shrink-0 opacity-60" />
        </button>

        <button
          type="button"
          onClick={() => {
            if (!isInstalled && isInstallable) {
              install();
            } else {
              onOpenInstallGuide();
            }
          }}
          className="w-full px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[52px] sm:min-h-[58px] flex items-center justify-between gap-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer text-right"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 bg-black text-white dark:bg-white dark:text-black">
              <Download className="w-4 h-4 shrink-0" />
            </span>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-sm font-semibold truncate">
                {!isInstalled && isInstallable ? 'تثبيت التطبيق الآن' : 'دليل التثبيت على جهازك'}
              </div>
              <div className="text-[11px] sm:text-xs text-[#6E6E73] dark:text-[#98989D] truncate">
                {isInstalled ? 'التطبيق مثبت ويعمل دون اتصال ✓' : 'iPhone · Android · iPad · macOS'}
              </div>
            </div>
          </div>
          <ChevronLeft className="w-4 h-4 shrink-0 opacity-60" />
        </button>
      </section>
      </div>

      <footer className="mt-auto pt-10 pb-1 text-center">
        <p className="text-xs font-medium text-[#8E8E93] dark:text-[#8E8E93]">
          تم التطوير بواسطة <span dir="ltr" className="font-semibold">Afnan Al Mutairi</span>
        </p>
      </footer>
    </div>
  );
};
