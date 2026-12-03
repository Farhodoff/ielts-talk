# PROGRESS

Branch: `work/beginner-mode`. Barcha ish shu branchda. main'ga o'tilmagan, push/deploy qilinmagan.
Production bazaga tegilmagan. `.env` o'qilmagan va commit qilinmagan.

## 1-bosqich: asosni tuzatish

### T1 — [x] Commit qilinmagan o'zgarishlarni saqlash

- `work/beginner-mode` branch ochildi (main'dan).
- `.perch/` `.gitignore` ga qo'shildi.
- 38 fayl (23 o'zgartirilgan + 14 untracked + TASKS.md) maxfiy kalit uchun skanerdan o'tkazildi
  (`sk-`, JWT, `sb_secret_`, `AIza`, `ghp_`, private key patternlari) — topilmadi.
- Commit: `88e6ab3 chore: snapshot uncommitted work on work/beginner-mode`. `git status` toza.

### T2 — [x] AuthPage.tsx dagi ishlatilmagan import

- Tekshirildi: `getPasswordRecoveryRedirect` AuthPage'da **hech qachon chaqirilmagan**.
  Parol tiklash oqimi `ForgotPasswordModal` (25-qator) va `AccountSection` (73-qator) orqali
  ketadi, ikkisi ham redirect'ni o'zi hisoblaydi. Ya'ni import shunchaki ortib qolgan.
- `src/pages/AuthPage.tsx:2` — importdan `getPasswordRecoveryRedirect` olib tashlandi,
  `isPasswordRecoveryLocation` qoldi (u ishlatiladi).
- `npx tsc --noEmit` → exit 0. `npm run build` → exit 0. `npx eslint . --max-warnings 0` → exit 0.
  `npx vitest run` → 163 fayl / 1416 test pass, 4 skip, exit 0.
- Commit: `ef0925a fix(auth): drop unused getPasswordRecoveryRedirect import`.

### T3 — [x] Foydalanuvchi darajasini AI tutorga uzatish

- Zanjir tekshirildi va uzildi: `converseWithCoachStructured` va `streamCoachDialogue`
  `buildCoachPrompts` ni `userLevel`siz chaqirardi → default `'B2'`. `SpeakingCoachPage:579`
  da `activeCefrLevel="B2"` hardcoded edi, `RealtimeVoiceOverlay` propni `_activeCefrLevel`
  deb qabul qilib ishlatmasdi.
- `normalizeCoachLevel()` qo'shildi (`src/utils/ai/aiCoach.ts`): CEFR kodlari, IELTS band
  satrlari (`5.5`, `7.0 – 8.0`) va `ZERO` ni taniydi. Noma'lum/bo'sh qiymat → **A1**, hech qachon B2.
- `userLevel` uzatildi: `streamCoachDialogue` → `converseWithCoachStructured` →
  `converseWithCoach` → `useCoachDialogue` → `SpeakingCoachPage`.
- `SpeakingCoachPage` darajani `LearningProgressionService.getCurrentLevel(user, 'en')` dan oladi.
  `buildCoachPrompts` default `'B2'` → `'A1'` ga o'zgartirildi.
- `RealtimeVoiceOverlay` endi faol darajani ko'rsatadi (ishlatilmayotgan prop emas).
- Test: `src/utils/ai/__tests__/coachLevel.test.ts` — 13 test. A1 uchun promptda
  `USER LEVEL: A1` borligi, B2 uchun `USER LEVEL: B2`, noma'lum daraja B2 bo'lmasligi,
  provider'ga yuborilgan system prompt tekshiriladi (mock bilan).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  164 fayl / 1429 test pass, 4 skip, exit 0.
- Commit: `b03b477 feat(coach): pass the learner's CEFR level into the AI tutor prompt`.

### T4 — [x] A1/A2 uchun tutor uslubi

- `buildCoachPrompts` da `beginner = language === 'en' && isBeginnerLevel(cefrLevel)`.
  A1/A2 da `persona === 'roast'` → `effectivePersona = 'gentle'` (Sarah, kind ESL tutor).
  B2 da `roast` o'z holida qoladi.
- `BEGINNER MODE` bloki qo'shildi: jumla maksimum 12 so'z, faqat A1/A2 lug'ati va
  present/past simple, **bitta xabarda bitta savol**, reply/ttsText 100% inglizcha,
  `correction.explanation` **o'zbekcha** (lotin), maqtov + yumshoq tuzatish, roast taqiqlangan.
- Ingliz JSON kontraktida `explanation` maydoni beginner uchun o'zbekcha izoh talab qiladi.
- Yapon tili rejimi tegilmadi: `beginner` faqat `language === 'en'` da true, JLPT matni
  va yapon personalari (`鬼先生`, `ケン先生`) o'zgarishsiz.
- Test: `src/utils/ai/__tests__/coachBeginnerStyle.test.ts` — 12 test (A1/A2/B1/B2 personasi,
  BEGINNER MODE bloki, bitta savol, o'zbekcha izoh, yapon rejimi o'zgarmasligi).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  165 fayl / 1441 test pass, 4 skip, exit 0.
- Commit: `d5031b6 feat(coach): gentle beginner tutor style for A1/A2`.

### T5 — [x] getWeakItemsPromptSnippet ga to'g'ri userId

- Muammo: `buildCoachPrompts` `getWeakItemsPromptSnippet(language)` ni userIdsiz chaqirardi.
  `ErrorVaultService.getStorageKey()` userId bo'lmasa `ielts_talk_user_cache` dagi
  foydalanuvchiga tushadi → boshqa akkaunt xatolari promptga tushishi mumkin edi.
  `converseWithCoachStructured` esa `_userKey` ni umuman ishlatmasdi.
- `buildCoachPrompts(..., userId)` qo'shildi va snippet doim aniq egalik kaliti bilan
  chaqiriladi (`userId || 'guest'`).
- `converseWithCoachStructured` `userKey` ni uzatadi; `streamCoachDialogue` va
  `useCoachDialogue` `user.id` ni beradi.
- Test: `src/utils/ai/__tests__/coachWeakItemsIsolation.test.ts` — 5 test. User A ning
  xatosi B ning promptiga tushmasligi, eski `ielts_talk_user_cache` orqali sizib chiqmasligi,
  guest promptida login qilgan foydalanuvchi xatosi yo'qligi, til bo'yicha filtrlash.
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  166 fayl / 1446 test pass, 4 skip, exit 0.
- Commit: `851f7ca fix(coach): scope the weak-items snippet to the signed-in user`.

## 2-bosqich: kunlik o'rganish

### T6 — [x] 60 daqiqalik kunlik reja

- Yangi servis yozilmadi. `AdaptivePlanService` (mavjud) ga `generateDailyBlockPlan()` qo'shildi.
  U `LearningOrchestrator` ning `UserLearningState` shaklini va `CurriculumLessonResolver` ni
  ishlatadi. `generateDailyPlan()` hech qayerdan chaqirilmasdi (faqat testlarda) — yangi metod
  shu servisning ichida.
- Tarkib: `DAILY_BLOCK_MINUTES` = review 10 + grammar 20 + practice 15 + vocabListening 10 +
  aiConversation 5 = **60** (`DAILY_BLOCK_TOTAL_MINUTES`).
- Grammatika: `pickNextMurphyTopic()` `IELTS_GRAMMAR_DATABASE` dan **Murphy unit raqami bo'yicha
  tartiblangan** mavzuni oladi (`getMurphyUnitNumber`, `getMurphyOrderedTopics`), CEFR darajaga
  filtrlaydi va tugatilgan mavzularni o'tkazib yuboradi. Kuniga **bitta** mavzu.
- Amaliyot bloki: eng zaif ko'nikma (`masteryProfile.topWeaknesses[0]`) yoki navbatdagi dars.
- AI ishlamasa ham reja chiqadi: metodda hech qanday AI/network chaqiruvi yo'q, deterministik.
- Test: `src/services/__tests__/DailyBlockPlan.test.ts` — 15 test (jami 60 daqiqa, 10/20/15/10/5
  taqsimoti, bitta Murphy mavzusi, tartib, determinizm, AI'siz ishlashi, unit tartibi, keyingi unit).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  167 fayl / 1461 test pass, 4 skip, exit 0.
- Commit: `0efde16 feat(plan): 60-minute daily block on the existing plan services`.

### T7 — [x] Grammatika xatosi 1, 3, 7 kundan keyin qaytadi

- `GRAMMAR_REVIEW_OFFSETS_DAYS = [1, 3, 7]` (`AdaptivePlanService.ts`).
- `buildGrammarReviewSchedule(topicId, failedOn)` → `{ topicId, failedOn, reviewDates }`.
  Sana hisobi mavjud `addCalendarDays()` (`src/utils/srs.ts`) orqali — kalendar kuni
  semantikasi, DST/vaqt mintaqasi siljishisiz.
- `getDueGrammarReviews(entries, today)` — bugungi sanaga to'g'ri keladigan mavzular.
- `generateDailyBlockPlan(state, { dueGrammarReviews, today })`: muddati kelgan mavzu
  navbatdagi yangi Murphy unitdan **ustun** turadi va `metadata.isReview = true`,
  `metadata.reviewFailedOn` bilan belgilanadi. Reja baribir 60 daqiqa.
- Test: `src/services/__tests__/GrammarReviewSchedule.test.ts` — 14 test (1/3/7 offsetlari,
  oy va yil chegarasi, xato kunida va 2-kunda qaytmasligi, 1/3/7-kunda qaytishi, 7 kundan
  keyin qaytmasligi, reja ichida qaytishi va 60 daqiqada qolishi).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  168 fayl / 1475 test pass, 4 skip, exit 0.
- Commit: `1f735ad feat(plan): bring failed grammar topics back on day 1, 3 and 7`.
