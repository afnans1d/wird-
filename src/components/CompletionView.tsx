import React from 'react';
import { motion } from 'motion/react';
import { Home, RotateCcw, CheckCircle2 } from 'lucide-react';
import { PaperConfettiBurst, WirdLogoMark } from './Illustrations';

interface CompletionViewProps {
  period: 'morning' | 'evening';
  completedCount: number;
  skippedCount: number;
  totalCount: number;
  isDark: boolean;
  reducedMotion: boolean;
  onReturnHome: () => void;
  onReviewAdhkar?: () => void;
  onRestartSkipped?: () => void;
}

export const CompletionView: React.FC<CompletionViewProps> = ({
  period,
  completedCount,
  skippedCount,
  totalCount,
  reducedMotion,
  onReturnHome,
  onRestartSkipped,
}) => {
  return (
    <>
      <PaperConfettiBurst reducedMotion={reducedMotion} />

      <div className="w-full max-w-2xl mx-auto py-4 sm:py-8 md:py-12 px-1 sm:px-2">
        <div className="relative">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 rounded-[24px] sm:rounded-[32px] md:rounded-[36px] p-5 sm:p-8 md:p-12 border shadow-card-apple text-center space-y-5 sm:space-y-7 overflow-hidden bg-[#F5F5F7] dark:bg-[#1C1C1E] border-black/[0.08] dark:border-white/[0.12]"
          >
            {/* Enlarged Official WIRD Logo */}
            <div className="flex justify-center pt-0.5 sm:pt-1">
              <WirdLogoMark className="h-12 sm:h-16 md:h-20 w-auto" />
            </div>

            {/* Clean Apple Checkmark Badge (no rotating animation) */}
            <div className="flex justify-center">
              <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-white dark:bg-[#2C2C2E] border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 sm:w-9 sm:h-9" style={{ color: '#81BC00' }} />
              </div>
            </div>

            {/* Exact User Encouraging Phrase */}
            <div className="space-y-2 sm:space-y-3">
              <p className="text-[11px] sm:text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
                {period === 'morning' ? 'أذكار الصباح' : 'أذكار المساء'}
                <span className="mx-1.5 sm:mx-2">·</span>
                <span className="font-numeric">
                  أتممت {completedCount} من {totalCount} ذكراً
                </span>
                {skippedCount > 0 && (
                  <>
                    <span className="mx-1.5 sm:mx-2">·</span>
                    <span className="font-numeric">تم تخطي {skippedCount}</span>
                  </>
                )}
              </p>

              <h1
                className="text-xl sm:text-2xl md:text-4xl font-bold font-arabic-display leading-[1.5] text-black dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                ما شاء الله عليك ، أتممت وِردك انت الان في حفظ الله
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={onReturnHome}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-[48px] px-6 sm:px-7 py-2.5 sm:py-3 rounded-2xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>العودة إلى الرئيسية</span>
              </button>

              {skippedCount > 0 && onRestartSkipped && (
                <button
                  type="button"
                  onClick={onRestartSkipped}
                  className="w-full sm:w-auto min-h-[42px] sm:min-h-[48px] px-5 py-2.5 sm:py-3 rounded-2xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 text-[#6E6E73] dark:text-[#98989D] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>العودة للأذكار المتخطّاة</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};
