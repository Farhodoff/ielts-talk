import { callSelectedAIProvider } from '../utils/ai/aiCore';

export interface AIGuidance {
  badge: string;
  tip: string;
  recommendedAction: string;
}

const CACHE_PREFIX = 'ielts_ai_guidance_';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function getCached(key: string): AIGuidance | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data) {
      return parsed.data;
    }
  } catch {}
  return null;
}

function setCached(key: string, data: AIGuidance) {
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {}
}

export const AIGuidanceService = {
  /**
   * Generates or retrieves cached smart post-lesson guidance.
   * Completely token-optimized with local hashing and deduplication.
   */
  async getPostLessonGuidance(
    lessonTitle: string,
    level: string,
    percentage: number,
    mistakesCount: number,
    newCardsCount: number,
  ): Promise<AIGuidance> {
    const cacheKey = `lesson_${lessonTitle}_p${percentage}_m${mistakesCount}_c${newCardsCount}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return cached;
    }

    // Default fast offline fallback if AI takes time or network is offline
    const fallback: AIGuidance = {
      badge: percentage >= 80 ? 'Ajoyib natija! 🎯' : 'Dars yakunlandi! 💡',
      tip:
        percentage >= 80
          ? `«${lessonTitle}» mavzusini yaxshi o'zlashtirdingiz. Lug'atni mustahkamlash uchun flashcardlarni takrorlang.`
          : `«${lessonTitle}» darsidagi xatolaringiz qayd etildi. Keyingi darsga o'tishdan oldin qoidalarni ko'zdan kechiring.`,
      recommendedAction: newCardsCount > 0 ? 'Fleshkartalarni takrorlash' : "Keyingi darsga o'tish",
    };

    try {
      const prompt = `You are an encouraging IELTS & English coach. A student just finished lesson "${lessonTitle}" (Level: ${level}) with score ${percentage}%, ${mistakesCount} mistakes, ${newCardsCount} new flashcards.
Write concise advice in Uzbek (Latin script).
Return STRICT JSON ONLY with keys:
- "badge": short 2-3 word Uzbek praise or status (e.g. "Zo'r natija! 🌟")
- "tip": 1-2 practical, motivating sentences on what they learned and what to watch out for.
- "recommendedAction": a short action label (e.g. "Keyingi darsga o'tish" or "Fleshkartalarni takrorlash").
Keep output under 80 words. No markdown formatting.`;

      const response = await callSelectedAIProvider(prompt, undefined, true);
      const cleaned = response.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, '').trim();
      const parsed = JSON.parse(cleaned);

      if (parsed.badge && parsed.tip) {
        const guidance: AIGuidance = {
          badge: String(parsed.badge).slice(0, 40),
          tip: String(parsed.tip).slice(0, 300),
          recommendedAction: String(parsed.recommendedAction || fallback.recommendedAction).slice(
            0,
            50,
          ),
        };
        setCached(cacheKey, guidance);
        return guidance;
      }
    } catch (e) {
      console.warn('[AIGuidanceService] AI guidance fallback used:', e);
    }

    setCached(cacheKey, fallback);
    return fallback;
  },

  /**
   * Generates or retrieves daily study guidance when user enters the app.
   */
  async getDailyStudyGuidance(
    userName: string,
    level: string,
    streak: number,
    dueCards: number,
    completedLessons: number,
  ): Promise<AIGuidance> {
    const today = new Date().toISOString().slice(0, 10);
    const cacheKey = `daily_${today}_${level}_s${streak}_d${dueCards}_l${completedLessons}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return cached;
    }

    const fallback: AIGuidance = {
      badge: `Bugungi reja (${level}) 🔥`,
      tip:
        dueCards > 0
          ? `Xush kelibsiz! Bugun xotirangizda mustahkamlash uchun ${dueCards} ta fleshkarta navbatda turibdi.`
          : `Xush kelibsiz! Bugungi yangi grammatika va speaking darsingizni boshlash vaqti keldi.`,
      recommendedAction: dueCards > 0 ? "Fleshkartalarni ko'rish" : 'Darsni boshlash',
    };

    try {
      const prompt = `You are an IELTS coach. The student ${userName} opened the app today. Level: ${level}, Streak: ${streak} days, Due flashcards: ${dueCards}, Completed lessons: ${completedLessons}.
Write 1-2 sharp, motivating sentences in Uzbek (Latin script) giving them today's study guidance.
Return STRICT JSON ONLY:
{
  "badge": "short badge",
  "tip": "1-2 concise guidance sentences in Uzbek",
  "recommendedAction": "short CTA button label"
}`;

      const response = await callSelectedAIProvider(prompt, undefined, true);
      const cleaned = response.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, '').trim();
      const parsed = JSON.parse(cleaned);

      if (parsed.badge && parsed.tip) {
        const guidance: AIGuidance = {
          badge: String(parsed.badge).slice(0, 40),
          tip: String(parsed.tip).slice(0, 300),
          recommendedAction: String(parsed.recommendedAction || fallback.recommendedAction).slice(
            0,
            50,
          ),
        };
        setCached(cacheKey, guidance);
        return guidance;
      }
    } catch (e) {
      console.warn('[AIGuidanceService] Daily AI guidance fallback used:', e);
    }

    setCached(cacheKey, fallback);
    return fallback;
  },
};
