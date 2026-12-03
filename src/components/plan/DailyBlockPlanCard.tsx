import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Target } from 'lucide-react';
import { useStudyData } from '../../context/IeltsTalkContext';
import { LearningOrchestrator } from '../../services/LearningOrchestrator';
import { AdaptivePlanService, DAILY_BLOCK_TOTAL_MINUTES } from '../../services/AdaptivePlanService';
import type { UserLearningState } from '../../types/learningOrchestrator';
import type { DailyPlanItem } from '../../types/dailyPlan';
import { GrammarReviewStorage } from '../../utils/storage/grammarReviewStorage';
import { useEnglishGrammarMastery } from '../../hooks/useEnglishGrammarMastery';

const BLOCK_LABELS: Record<string, string> = {
  review: 'Takrorlash',
  grammar: 'Grammatika',
  practice: 'Mashq',
  vocabListening: "So'z va tinglash",
  aiConversation: 'AI suhbat',
};

/**
 * TASKS.md T6 — renders the fixed 60-minute daily block.
 *
 * The plan itself comes from AdaptivePlanService.generateDailyBlockPlan, which is
 * deterministic and needs no AI call. This card only supplies the learner state
 * and the grammar review ladder from T7.
 */
export function DailyBlockPlanCard() {
  const { user, flashcards } = useStudyData();
  const [state, setState] = useState<UserLearningState | null>(null);
  const [error, setError] = useState('');
  const { records } = useEnglishGrammarMastery();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setError('');
      try {
        const next = await LearningOrchestrator.getUserLearningState(user?.id || 'guest', {
          forceLanguage: 'en',
          cachedFlashcards: flashcards,
        });
        if (!cancelled) setState(next);
      } catch {
        if (!cancelled) setError('Kunlik reja yuklanmadi. Sahifani qayta oching.');
      }
    }
    void load();
    const onFocus = () => {
      void load();
    };
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', onFocus);
    };
  }, [user?.id, flashcards]);

  const completedTopicIds = useMemo(
    () =>
      Object.entries(records)
        .filter(([, status]) => status === 'mastered' || status === 'learned')
        .map(([id]) => id),
    [records],
  );

  const plan = useMemo(() => {
    if (!state) return null;
    return AdaptivePlanService.generateDailyBlockPlan(state, {
      completedGrammarTopicIds: completedTopicIds,
      dueGrammarReviews: GrammarReviewStorage.load(user?.id),
      today: new Date(),
    });
  }, [state, completedTopicIds, user?.id]);

  if (error) {
    return (
      <section className="rounded-2xl border border-destructive/40 bg-card p-5">
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      </section>
    );
  }

  if (!plan) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground">Kunlik reja yuklanmoqda…</p>
      </section>
    );
  }

  const allocated = plan.items.reduce((sum, item) => sum + item.estimatedMinutes, 0);

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Target size={20} /> Bugungi 60 daqiqa
        </h2>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock size={16} />
          {allocated} / {DAILY_BLOCK_TOTAL_MINUTES} daqiqa
        </p>
      </div>

      <ol className="space-y-3">
        {plan.items.map((item: DailyPlanItem) => {
          const block = String(item.metadata?.block ?? '');
          const isReview = item.metadata?.isReview === true;
          return (
            <li
              key={item.id}
              className="flex flex-col gap-1 rounded-xl border border-border/60 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {BLOCK_LABELS[block] ?? block} · {item.estimatedMinutes} daq
                  {isReview && (
                    <span className="ml-2 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-600">
                      TAKRORLASH
                    </span>
                  )}
                </p>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.reason}</p>
              </div>
              <Link
                className="shrink-0 text-sm font-semibold text-primary underline"
                to={item.route}
              >
                Boshlash
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default DailyBlockPlanCard;
