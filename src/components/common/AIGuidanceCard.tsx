import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { AIGuidance, AIGuidanceService } from '../../services/AIGuidanceService';

interface AIGuidanceCardProps {
  lessonTitle?: string;
  level?: string;
  percentage?: number;
  mistakesCount?: number;
  newCardsCount?: number;
  onActionClick?: () => void;
  className?: string;
}

export const AIGuidanceCard: React.FC<AIGuidanceCardProps> = ({
  lessonTitle = 'English Lesson',
  level = 'A1',
  percentage = 100,
  mistakesCount = 0,
  newCardsCount = 0,
  onActionClick,
  className = '',
}) => {
  const [guidance, setGuidance] = useState<AIGuidance | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await AIGuidanceService.getPostLessonGuidance(
          lessonTitle,
          level,
          percentage,
          mistakesCount,
          newCardsCount,
        );
        if (isMounted) setGuidance(res);
      } catch (e) {
        console.warn('[AIGuidanceCard] Error loading guidance:', e);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [lessonTitle, level, percentage, mistakesCount, newCardsCount]);

  if (loading) {
    return (
      <div
        className={`animate-pulse rounded-2xl border border-primary/20 bg-primary/5 p-4 text-left ${className}`}
      >
        <div className="flex items-center gap-2 text-xs font-bold text-primary">
          <Sparkles size={14} className="animate-spin" />
          <span>AI Murabbiy tahlil qilmoqda...</span>
        </div>
        <div className="mt-2 h-3.5 w-3/4 rounded bg-primary/10" />
      </div>
    );
  }

  if (!guidance) return null;

  return (
    <div
      className={`rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-4 text-left shadow-sm transition-all hover:border-primary/40 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Lightbulb size={15} />
          </div>
          <span className="text-xs font-black uppercase tracking-wide text-primary">
            AI Murabbiy Yo'riqnomasi
          </span>
        </div>
        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
          {guidance.badge}
        </span>
      </div>

      <p className="mt-2.5 text-xs font-medium leading-relaxed text-foreground sm:text-sm">
        {guidance.tip}
      </p>

      {onActionClick && guidance.recommendedAction && (
        <button
          type="button"
          onClick={onActionClick}
          className="mt-3 flex items-center gap-1.5 text-xs font-bold text-primary transition-transform hover:underline active:scale-95"
        >
          <span>{guidance.recommendedAction}</span>
          <ArrowRight size={13} />
        </button>
      )}
    </div>
  );
};
