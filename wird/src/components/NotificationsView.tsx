import React from 'react';
import {
  ArrowRight,
  Clock,
  Moon,
  Sun,
  Globe,
  ChevronDown,
} from 'lucide-react';
import type { UserPreferencesState } from '../lib/storage';
import {
  detectPushCapabilities,
  syncPreferencesToWorker,
} from '../lib/push';
import { syncPreferencesToCloud } from '../lib/firebase';

interface NotificationsViewProps {
  deviceId: string;
  userId?: string;
  prefs: UserPreferencesState;
  isDark: boolean;
  onUpdatePrefs: (patch: Partial<UserPreferencesState>) => void;
  onOpenInstallGuide: () => void;
  onBackHome: () => void;
}

const COMMON_TIMEZONES = [
  'Asia/Riyadh',
  'Asia/Dubai',
  'Asia/Kuwait',
  'Asia/Qatar',
  'Asia/Bahrain',
  'Asia/Muscat',
  'Asia/Amman',
  'Africa/Cairo',
  'Africa/Casablanca',
  'Europe/London',
  'Europe/Paris',
  'America/New_York',
  'America/Los_Angeles',
];

const AppleSwitch: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  activeColor?: string;
}> = ({ checked, onChange, ariaLabel, activeColor = '#81BC00' }) => (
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

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  deviceId,
  userId,
  prefs,
  onUpdatePrefs,
  onBackHome,
}) => {
  const caps = detectPushCapabilities();

  const handlePrefChange = async (patch: Partial<UserPreferencesState>) => {
    const merged = { ...prefs, ...patch };
    onUpdatePrefs(patch);
    if (userId) {
      syncPreferencesToCloud(userId, merged).catch(() => {});
    }
    syncPreferencesToWorker(deviceId, merged).catch(() => {});
  };

  const tzOptions = Array.from(new Set([prefs.timezone, ...COMMON_TIMEZONES]));

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-14">
      {/* Header Row — cleanly aligned with shrink-0 & truncation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[42px] px-3.5 py-2 rounded-2xl flex items-center gap-1.5 text-xs font-semibold bg-[#F5F5F7] dark:bg-[#1C1C1E] text-black dark:text-white border border-black/[0.08] dark:border-white/[0.1] shrink-0 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          <span>الرئيسية</span>
        </button>

        <h1 className="text-lg sm:text-2xl font-bold font-arabic-display text-black dark:text-white truncate text-center">
          التنبيهات
        </h1>

        <span className="max-w-[130px] truncate text-[11px] font-medium px-2.5 py-1.5 rounded-xl bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.06] dark:border-white/[0.08] text-[#6E6E73] dark:text-[#98989D] shrink-0">
          {caps.platformLabel}
        </span>
      </div>

      {/* Morning & Evening Schedule & Timezone */}
      <section className="rounded-[30px] p-4 sm:p-6 bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-white/[0.1] space-y-4 sm:space-y-5 text-black dark:text-white overflow-hidden">
        <div className="flex items-center gap-2.5">
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#54ADD4', color: '#FFFFFF' }}
          >
            <Clock className="w-4 h-4 shrink-0" />
          </span>
          <h2 className="text-base font-bold font-arabic-display">
            مواعيد التذكير والمنطقة الزمنية
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {/* Morning reminder card */}
          <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.08] space-y-3 min-w-0 overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#FFAF22', color: '#FFFFFF' }}
                >
                  <Sun className="w-4 h-4 shrink-0" />
                </span>
                <span className="font-semibold text-sm truncate">تذكير أذكار الصباح</span>
              </div>
              <AppleSwitch
                checked={prefs.morningEnabled}
                onChange={(val) => handlePrefChange({ morningEnabled: val })}
                ariaLabel="تفعيل تذكير أذكار الصباح"
                activeColor="#FFAF22"
              />
            </div>

            <label className="block text-xs space-y-1.5 w-full min-w-0">
              <span className="block text-[#6E6E73] dark:text-[#98989D]">وقت التذكير الصباحي</span>
              <div className="w-full min-w-0 h-11 px-3 rounded-xl bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/10 dark:border-white/15 flex items-center justify-center overflow-hidden">
                <input
                  type="time"
                  dir="ltr"
                  value={prefs.morningTime}
                  disabled={!prefs.morningEnabled}
                  onChange={(e) => handlePrefChange({ morningTime: e.target.value })}
                  className="w-full max-w-full min-w-0 h-full bg-transparent border-0 outline-none appearance-none font-numeric text-sm text-center text-black dark:text-white disabled:opacity-45"
                />
              </div>
            </label>

            <p className="text-[11px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
              «صباح الخير ☀️ حان وقت أذكار الصباح حفظك الله»
            </p>
          </div>

          {/* Evening reminder card */}
          <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.08] space-y-3 min-w-0 overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#4D6FF4', color: '#FFFFFF' }}
                >
                  <Moon className="w-4 h-4 shrink-0" />
                </span>
                <span className="font-semibold text-sm truncate">تذكير أذكار المساء</span>
              </div>
              <AppleSwitch
                checked={prefs.eveningEnabled}
                onChange={(val) => handlePrefChange({ eveningEnabled: val })}
                ariaLabel="تفعيل تذكير أذكار المساء"
                activeColor="#4D6FF4"
              />
            </div>

            <label className="block text-xs space-y-1.5 w-full min-w-0">
              <span className="block text-[#6E6E73] dark:text-[#98989D]">وقت التذكير المسائي</span>
              <div className="w-full min-w-0 h-11 px-3 rounded-xl bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/10 dark:border-white/15 flex items-center justify-center overflow-hidden">
                <input
                  type="time"
                  dir="ltr"
                  value={prefs.eveningTime}
                  disabled={!prefs.eveningEnabled}
                  onChange={(e) => handlePrefChange({ eveningTime: e.target.value })}
                  className="w-full max-w-full min-w-0 h-full bg-transparent border-0 outline-none appearance-none font-numeric text-sm text-center text-black dark:text-white disabled:opacity-45"
                />
              </div>
            </label>

            <p className="text-[11px] text-[#6E6E73] dark:text-[#98989D] leading-relaxed">
              «مساء الخير 🌙 حان وقت أذكار المساء حفظك الله»
            </p>
          </div>
        </div>

        {/* Timezone */}
        <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
          <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#2C2C2E] border border-black/[0.06] dark:border-white/[0.08] space-y-3 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#81BC00', color: '#FFFFFF' }}
              >
                <Globe className="w-4 h-4 shrink-0" />
              </span>
              <span className="text-sm font-semibold truncate">المنطقة الزمنية المحلية</span>
            </div>

            <div className="relative w-full min-w-0">
              <select
                dir="ltr"
                value={prefs.timezone}
                aria-label="المنطقة الزمنية المحلية"
                onChange={(e) => handlePrefChange({ timezone: e.target.value })}
                className="w-full max-w-full min-w-0 box-border h-11 pl-3.5 pr-9 rounded-xl bg-[#F5F5F7] dark:bg-[#1C1C1E] border border-black/10 dark:border-white/15 font-numeric text-xs text-black dark:text-white appearance-none"
              >
                {tzOptions.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="w-4 h-4 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] dark:text-[#98989D]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
