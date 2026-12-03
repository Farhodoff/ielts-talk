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

### T8 — [x] Suhbat tarixi sahifa yangilanganda yo'qolmaydi

- Yangi modul: `src/utils/storage/coachHistoryStorage.ts` (mavjud `safeLocalStorage`
  ustida — quota xatosiga chidamli, hech qachon throw qilmaydi).
- Kalit: `ielts_talk_coach_history_{userId||'guest'}_{lang}` — **foydalanuvchi bo'yicha
  alohida** (va til bo'yicha ham). `COACH_HISTORY_MAX_MESSAGES = 50`; `trimCoachHistory()`
  oxirgi 50 xabarni qoldiradi va buzuq yozuvlarni tashlaydi.
- `SpeakingCoachPage.tsx`: `useState` boshlang'ich qiymati endi `CoachHistoryStorage.load(user?.id, 'en')`
  dan tiklanadi; `useEffect` har o'zgarishda `save()` qiladi.
- Buzuq JSON, mavjud bo'lmagan localStorage — barchasi bo'sh suhbatga tushadi, sahifa buzilmaydi.
- Test: `src/utils/storage/__tests__/coachHistoryStorage.test.ts` — 12 test (saqlash/tiklash,
  50 xabar chegarasi, foydalanuvchi va til bo'yicha ajratish, guest bucket, buzuq payload,
  noto'g'ri yozuvlarni tashlash, clear, storage yo'qligi, correction/translation round-trip).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  169 fayl / 1487 test pass, 4 skip, exit 0.
- Commit: `5ec74fb feat(speaking): persist coach conversation across page refresh`.

### T9 — [x] `speaking_sessions` uchun anonim SELECT/INSERT yopiladi (faqat migratsiya fayli)

- **Kod tekshiruvi (avval talab qilingan):** anonim yozish ishlatiladimi?
  - `src/services/ScenarioService.ts:saveSessionResult()` — user topilmasa `payload.user_id`
    **qo'shilmaydi** va insert baribir bajariladi → bu anon INSERT.
  - `src/hooks/useSessions.ts:addCoachSession()` — xuddi shunday, `user_id` faqat haqiqiy UUID
    bo'lsa qo'shiladi.
  - Ikkala joyda ham insert `try/catch` ichida; xato yutiladi va sessiya localStorage'da qoladi
    (`ScenarioService` `history.slice(0,50)` bilan saqlaydi). Ya'ni **hech qanday ishlaydigan
    yo'l anon yozishga bog'liq emas** — yopilsa, foydalanuvchi hech narsa yo'qotmaydi.
- **Mavjud teshik:** `20260812_speaking_sessions_and_scenarios.sql` `USING (true)` /
  `WITH CHECK (true)` bilan "Public read/insert/update" yaratgan;
  `20260907000000_fix_admin_sessions_rls_and_rpc.sql` read policyni `TO authenticated, anon`
  qilib qayta yaratgan va `GRANT SELECT ... TO anon` bergan. `20260912000000_...` read qismini
  yopgan, lekin anon INSERT va anon grantlar qolgan.
- **Yozilgan fayl:** `supabase/migrations/20261203000000_close_anon_speaking_sessions.sql`
  - RLS yoqiladi; tarixda ishlatilgan **barcha** permissiv policylar `DROP POLICY IF EXISTS`
    bilan o'chiriladi (idempotent).
  - Faqat `TO authenticated` policylar: SELECT/INSERT/UPDATE/DELETE, `auth.uid() = user_id`,
    admin uchun `public.is_admin()` ko'rish huquqi.
  - `REVOKE ALL ... FROM anon` va `FROM PUBLIC`; `GRANT ... TO authenticated` va `service_role`.
  - Fayl oxirida tekshirish uchun `pg_policy` / `role_table_grants` so'rovlari izohda.
- **Bazaga qo'llanmadi** (topshiriq qoidasi). `supabase db push` / `migration up` ishlatilmadi.
- Test: `src/services/__tests__/speakingSessionsAnonPolicy.test.ts` — 11 test (fayl mavjudligi,
  `TO anon` yo'qligi, `USING (true)` yo'qligi, REVOKE'lar, legacy policylarning drop'i,
  authenticated policylar, admin ko'rish huquqi, idempotentlik, kodning anon insertga
  bog'liq emasligi).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  170 fayl / 1498 test pass, 4 skip, exit 0.

### T10 — [x] Grammatika qamrovi hisoboti (76 mavzu)

- `GRAMMAR_COVERAGE.md` yaratildi. Raqamlar qo'lda yozilmadi: `IELTS_GRAMMAR_DATABASE`
  runtime'da o'qildi (`npx tsx` bilan dump qilinib, hisobot shundan generatsiya qilindi).
- **76 mavzu** — hammasi jadvalda: `id`, `Unit (id)`, `Unit (title)`, daraja, quiz soni, sarlavha.
  Har mavzuda **10** quiz savoli, jami **760**.
- Daraja bo'yicha: A1 35, A2 9, B1 10, B2 10, C1 12.
- Yetishmayotgan unit raqamlari: id'larda **39 xil** raqam bor (1–109 oralig'ida),
  **70 tasi yo'q** — ro'yxati faylda.
- **Ikki muhim topilma (hisobotda hujjatlashtirilgan):**
  1. `33, 34, 35, 36, 38, 40` unit raqamlari **ikki xil mavzuda** ishlatilgan (C1 to'plami
     A1–B2 raqamlarini qayta ishlatgan) — unit raqami o'zi mavzuni aniqlamaydi.
  2. **46 tadan 35 tasida** `id` dagi unit raqami bilan `title` dagi "Unit N" **mos kelmaydi**
     (sarlavha raqamlari 1…70 ketma-ket, id raqamlari haqiqiy Murphy unitlari). Ya'ni T6 dagi
     kunlik reja id bo'yicha tartiblaganda foydalanuvchi ekranda ko'radigan unit raqamiga
     to'g'ri kelmaydi. Bu — alohida tuzatish talab qiladigan ma'lumot nomuvofiqligi.
- Kitob matni ko'chirilmagan: faqat id, unit raqami, daraja, quiz soni va ilovada allaqachon
  ko'rinadigan sarlavhalar. Test buni `explanation`/`uzbekMeaning`/`ieltsRelevance`/misol
  gaplar hisobotda **yo'qligi** bilan tekshiradi.
- Test: `src/data/ielts/__tests__/grammarCoverageReport.test.ts` — 9 test (76 mavzu to'liqligi,
  har biriga daraja va quiz soni, jami quiz soni, yetishmayotgan unitlar, takrorlangan unitlar,
  id/title nomuvofiqligi, daraja bo'yicha yig'indi, kitob matni yo'qligi).
- `npm run build` → 0, `npx eslint . --max-warnings 0` → 0, `npx vitest run` →
  171 fayl / 1507 test pass, 4 skip, exit 0.

---

## T6–T10 dan keyingi tuzatish — kod haqiqiy oqimga ulandi

T6–T10 bajarilgandan keyin tekshiruv bir muammoni ko'rsatdi: **T6 va T7 kodi hech qayerdan
chaqirilmasdi.** `generateDailyBlockPlan`, `buildGrammarReviewSchedule`, `getDueGrammarReviews`
butun `src` bo'ylab faqat test fayllarida uchraydi. Ya'ni testlar o'tardi, lekin foydalanuvchi
60 daqiqalik rejani ham, 1/3/7 kunlik takrorlashni ham ko'rmasdi. T8 ulangan edi
(`SpeakingCoachPage`), T9 esa faqat migratsiya fayli bilan cheklangan edi.

### T6 — 60 daqiqalik reja sahifada ko'rinadi

- Yangi `src/components/plan/DailyBlockPlanCard.tsx`: `LearningOrchestrator.getUserLearningState()`
  bilan holat oladi, `AdaptivePlanService.generateDailyBlockPlan()` chaqiradi, 5 blokni
  (Takrorlash / Grammatika / Mashq / So'z va tinglash / AI suhbat) daqiqalari bilan chiqaradi,
  jami `allocated / 60` ko'rsatiladi. Har blokda "Boshlash" havolasi — `item.route`.
- Takrorlash bloki `metadata.isReview` bo'lsa "TAKRORLASH" belgisi bilan ajralib turadi.
- `src/pages/PersonalPlanPage.tsx:87` da `<DailyBlockPlanCard />` qo'shildi.
- AI chaqiruvi yo'q: karta AI'siz ham chiziladi (test buni tekshiradi).

### T7 — xato javob jadvalni haqiqatan boshlaydi

- Yangi `src/utils/storage/grammarReviewStorage.ts`: `GrammarReviewStorage.load/save/clear/recordMistake`,
  kalit `ielts_talk_grammar_review_{userId||'guest'}`, `GRAMMAR_REVIEW_MAX_ENTRIES = 100`.
  Bir mavzuda qayta xato qilinsa jadval **qaytadan** boshlanadi (ikkita jadval ustma-ust tushmaydi).
- `src/components/ielts/IeltsGrammarMaster.tsx`: noto'g'ri javob shoxobchasida
  `GrammarReviewStorage.recordMistake(topicId, user?.id, new Date(), buildGrammarReviewSchedule)`.
  To'g'ri javob shoxobchasida chaqirilmaydi (test bilan qo'riqlanadi).
- `DailyBlockPlanCard` jadvalni `GrammarReviewStorage.load(user?.id)` dan o'qib rejaga beradi.

### T9 — anon yozish kodda ham yopildi

- `src/services/ScenarioService.ts`: `effectiveUserId` bo'lmasa insert'gacha `return` — mehmon
  sessiyasi faqat localStorage'da qoladi (u allaqachon yozilgan).
- `src/hooks/useSessions.ts`: `speaking_sessions` insert'i `activeUserId` haqiqiy UUID bo'lmasa
  bajarilmaydi; `speaking_coach_sessions` va lokal saqlash yo'li o'zgarmadi.
- Migratsiya fayli (`20261203000000_close_anon_speaking_sessions.sql`) o'zgarmadi, bazaga
  qo'llanmadi.

### Test fixture tuzatishi (majburiy)

- `src/utils/__tests__/speaking_coach_admin_real_data_persistence.test.ts` "User A saqlaydi" deb
  ataladi, lekin id'lari `'user-a-uuid-1234'` — haqiqiy UUID emas. Eski kod shu sababli
  **ownersiz** qator yozardi. Fixture'lar haqiqiy v4 UUID'ga o'tkazildi; test endi o'z nomiga mos
  ishlaydi. Bu testni yumshatish emas: u avval noto'g'ri holatni tasdiqlab turgan edi.

### Yangi testlar

- `src/utils/storage/__tests__/grammarReviewStorage.test.ts` — **12 test**: kalit, bo'sh holat,
  1/3/7 sanalari, qayta yuklash, foydalanuvchilar ajratilishi, jadvalning qayta boshlanishi,
  ikki mavzu yonma-yon, 100 ta chegara, buzuq JSON, buzuq yozuvlarni tashlash, rejaga ulanish,
  `clear` faqat bitta foydalanuvchiga ta'sir qilishi.
- `src/services/__tests__/beginnerModeWiring.test.ts` — **8 test**: sahifa kartani chizishi,
  karta `generateDailyBlockPlan` + jadval bilan ishlashi, AI'siz chizilishi, xato javob jadvalni
  boshlashi, to'g'ri javob boshlamasligi, `ScenarioService` va `useSessions` qo'riqchilari
  insert'dan oldin turishi, migratsiyada `REVOKE ... FROM anon` va `TO authenticated` borligi.

### Darvozalar (oxirgi holat)

- `npm run build` → exit 0, `✓ built in 2.92s`
- `npx eslint . --max-warnings 0` → exit 0, chiqish 0 qator
- `npx vitest run` → exit 0, **173 fayl / 1527 test pass, 4 skip**
- Bir marta to'liq suite'da 8 fayl 5s timeout bilan yiqildi (`LessonService`,
  `LearningOrchestrator`, `LearningSignalService`, `Phase19E2ELearningLoop`,
  `performance_scalability_audit`, `LessonPlayerPage`). Har biri yakka holda o'tadi
  (`LessonService` + `LearningOrchestrator` → 21 passed); keyingi to'liq run'da hammasi o'tdi.
  Bu parallel yuklamadagi mavjud flaky, bu o'zgarishlar bilan aloqasi yo'q.
