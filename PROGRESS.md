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

---

# TASKS_NEXT.md — N1…N5 (2026-12-04)

Branch `work/beginner-mode`. Hammasi bajarildi, `[!]` yo'q. PDFdan matn ko'chirilmadi,
PDF commit qilinmadi (`.gitignore:83` da `*.pdf`).

## N1 — unit raqamlari va GRAMMAR_MAP.md

- `Essential-Grammar-in-Use.pdf` (299 bet) mundarijasi o'qildi: **114 unit**, faqat raqam va nom.
- Baza 76 mavzu: 46 `murphy_uNN_*`, 30 `ielts_*`. **35 ta id/title nomuvofiqligi** topildi;
  naqsh bir xil edi: **id to'g'ri, sarlavhadagi raqam xato**.
- `src/data/ielts/ielts_grammar_data.ts`: 33 ta A1/A2 sarlavha raqami id'ga moslandi;
  10 ta ilg'or (`murphy_u33..u40_*`) `Unit N:` → `Advanced:`; 30 ta `ielts_*` `Unit N:` →
  `IELTS Unit N:` (58/59/64 to'qnashuvi yo'qoldi). **ID'lar o'zgarmadi** — saqlangan progress
  buzilmadi.
- Natija: nomuvofiqlik **0**, takrorlangan unit raqami **0**.
- `GRAMMAR_MAP.md` (165 qator): **bor 36 / qisman 18 / yo'q 60 = 114**.
- `scripts/generate-grammar-coverage.ts` yozildi (generator yo'q edi), `GRAMMAR_COVERAGE.md`
  qayta generatsiya qilindi: "reused: **none**", "**0 of 46** mismatch".
- Testlar: `grammarMap.test.ts` **11 pass**, `grammarCoverageReport.test.ts` yangilandi
  (eski 35/46 va reused assertion'lari) — coverage + map **20 pass**.

## N2 — kunlik reja tuzatilgan tartibda

- `src/services/AdaptivePlanService.ts`: `getVisibleMurphyUnit(topic)` (sarlavhadan `Unit N`),
  `getMurphyOrderedTopics` endi ko'rinadigan unit bo'yicha saralaydi, `pickGrammarTopicForPlan`
  qo'shildi va reja bloki unga ulandi. "Murphy unit N" izohi faqat haqiqiy unit bo'lsa yoziladi
  (B1/B2/C1 da Murphy uniti yo'q — ular endi da'vo qilmaydi).
- `src/services/__tests__/DailyPlanUnitOrder.test.ts` — **8 pass** (due review 1/3/7
  `buildGrammarReviewSchedule` bilan). `DailyBlockPlan.test.ts` — **15 pass**.

## N3 — dastlabki 5 dars

- Muammo: `firstFiveSpeaking.ts` `applyFirstFiveSpeaking` practice'ni 3 ta, testni 5 ta savolga
  qisqartirardi; 1 misol, 8 mashq bor edi.
- Yangi `src/data/curriculum/firstFiveLessons.ts` (16 036 bayt): 5 dars (`en-a1-u1-l1`,
  `en-a1-u1-be-questions`, `en-a1-u1-present-continuous`,
  `en-a1-u1-present-continuous-questions`, `en-a1-u2-l3`) uchun o'zbekcha sodda tushuntirish,
  **5 misol**, **10 mashq** javob+izoh bilan, 5 test savoli. Yangidan yozilgan.
- `englishA1.ts` ga `applyFirstFiveLessons` ulandi: `ENGLISH_A1_LESSONS = A1_LESSONS
.map(applyFirstFiveSpeaking).map(applyFirstFiveLessons)`.
- `LESSON_REVIEW.md` — **274 qator**, 5 darsning to'liq matni, har misol uchun "nega shunday"
  izohi bilan.
- `src/data/curriculum/__tests__/firstFiveLessons.test.ts` — **12 pass**. Test yozilganda
  haqiqiy xato topdi: 3 ta darsda ikkita mashq savoli bir xil edi (9 unikal / 10). Savollar
  aniqlashtirildi, keyin o'tdi.

## N4 — xato javob → TAKRORLASH (Playwright)

- `e2e/grammar-review-reminder.spec.ts` — **2 test pass** (`--workers=1`).
  1. Xato javob beriladi → `GrammarReviewStorage` 1/3/7 jadvalini yozadi
     (`failedOn: 2026-03-01`, `reviewDates: ['2026-03-02','2026-03-04','2026-03-08']`),
     soat `page.clock.setFixedTime` bilan 1 kun oldinga suriladi, `/personal-plan` da
     **TAKRORLASH** belgisi ko'rinadi va blok xato qilingan mavzuga bog'lanadi.
  2. Xato qilingan kuni reja ochilsa belgi **yo'q** (jadval hali yetib kelmagan).
- Mock sessiya: `?preview=true` (`MOCK_PREVIEW_USER`), baza ishlatilmaydi.
- `npx playwright install chromium` bajarildi (brauzer o'rnatilmagan edi).
- Test yozishda haqiqiy selektor xatosi topildi: `/Testlar/` "Mock Testlar" navigatsiyasiga
  tegardi; `/^Testlar \(/` ga o'zgartirildi.

## N5 — Oxford 3000 vs A1/A2 decklar

- `scripts/vocab-coverage.ts` yozildi; `American_Oxford_3000.pdf` (11 bet) matn qatlamidan
  o'qiladi, daraja teglari bilan. Decklar **faqat o'qildi**.
- `VOCAB_REPORT.md` (61 qator). Natija:

  | Level | Book | Deck (distinct) | Covered     | Missing | Extra |
  | ----- | ---- | --------------- | ----------- | ------- | ----- |
  | A1    | 898  | 895             | 895 (99.7%) | 3       | 0     |
  | A2    | 864  | 860             | 859 (99.4%) | 5       | 1     |

- Yetishmayotgan A1: `lie`, `live`, `t-shirt`. A2: `can`, `outside`, `refuse`, `ring`, `wind`.
  Kitobda umuman yo'q kartochka: `candle` (A2 deck).
- Takrorlangan so'z: **0** (A1 deckda 897 karta / 895 unikal — ikki karta bir so'zni beradi).
- Parse uch marta tuzatildi: POS qo'shimchasi headword bilan ketardi (A2 0% ko'rsatdi),
  `can1`/`wind2` kabi yopishgan sezgi raqamlari, va PDF'da o'ralgan qatorlar.
- `src/data/decks/__tests__/vocabCoverageReport.test.ts` — **10 pass**.

## Darvozalar (oxirgi holat, 2026-12-04)

- `npm run build` → exit 0 (`PWA v1.3.0`, 105 precache entry)
- `npm run lint` → exit 0, chiqish 0 qator
- `npx vitest run` → exit 0, **177 fayl / 1568 test pass, 4 skip**
- `npx playwright test e2e/grammar-review-reminder.spec.ts` → **2 pass**

### Eski testlar yangilandi (o'chirilmadi)

- `firstFiveSpeaking.test.ts`: practice 3 ta emas, birinchi 5 darsda 10 ta (N3), qolganlarida 3 ta.
- `lessonFlashcards.test.ts`: bitta aniq gap matnini (`'Hello! I am Malika.'`) qulflagandi;
  endi grammatik misol kartochkalari shaklini tekshiradi. Kod to'g'ri ishlayotgan edi —
  test faqat eskirgan matnni ushlab turardi.

## Boshlovchilar uchun erkin suhbat tutori (2026-12-04)

Maqsad: erkin suhbat rejimida (scenario yo'q), ingliz tilida, A1/A2 yoki "men boshlovchiman"
degan o'quvchi uchun AI tutor xulqini yaxshilash. Mavjud kod qayta yozilmadi — `buildCoachPrompts`
kengaytirildi, `SpeakingCoachPage` ga panel qo'shildi, vocabulary maydoni ishlatildi.

### Nima qilindi

- `src/utils/ai/beginnerTutor.ts` (yangi): `detectBeginnerCue` (o'zbekcha/inglizcha boshlovchi
  signallari + kirill), `getMurphyGrammarLadder` (unit bo'yicha yagona qadam),
  `getGrammarFocusTopic`, `hasMasteredGrammarPoint` (3 marta to'g'ri = keyingi unit),
  `resolveBeginnerContext`, `buildBeginnerScaffold`.
- `aiCoach.ts`: `CoachGrammarNote` tipi, `uzbekHelp`/`suggestedReply`/`grammarNote` maydonlari,
  JSON kontraktga shu uch maydon (faqat beginner uchun), `parseCoachResponse` da ikkala yo'lda
  ham (toza JSON va buzilgan JSON regex fallback) o'qiladi va tozalanadi.
- `src/utils/storage/vocabPanelStorage.ts` (yangi): so'zlar takrorlanmaydi (case-insensitive),
  foydalanuvchi + til bo'yicha localStorage, refresh'da tiklanadi, 60 so'z chegarasi.
- `src/hooks/speaking/useVocabPanel.ts` (yangi) va `BeginnerVocabPanel.tsx` (yangi):
  chat ostidagi "Yangi so'zlar" paneli — so'zlar, bitta grammatika izohi, o'zbekcha yordam
  va tayyor inglizcha gap.
- `useCoachDialogue.ts`: beginner kontekstini hisoblab ikkala chaqiruvga (stream + fallback)
  uzatadi, yangi maydonlarni xabarga qo'shadi.

### Nima o'zgarmadi

- Yapon rejimi: `BEGINNER FREE-CONVERSATION MODE` bloki hech qachon qo'shilmaydi, JLPT satri
  va yapon personasi joyida (test bilan tekshirilgan).
- Scenario rejimi: roleplay personasi va o'z qoidalari saqlanadi, beginner bloki qo'shilmaydi.
- B2 erkin suhbat: standart vazifa, yangi maydonlar yo'q.
- Mavjud ID'lar, testlar va funksiyalar o'chirilmadi.

### Yakuniy system prompt (A1, erkin suhbat, boshlovchi)

Quyidagi matn `buildCoachPrompts('men boshlovchiman, tushunmadim', [], 'en', 'gentle', null, 'A1', 'guest', { masteredUnits: [], correctUses: 0, forceBeginner: true })`
chaqiruvidan olingan (6452 belgi, 82 qator):

```text

      IDENTITY: Gordon, an uncompromisingly brutal, razor-sharp English Speaking Drill Master (the "Gordon Ramsay of Language Coaching").
                PERSONALITY & ROAST PHILOSOPHY:
                1. Deep Savage Critique: Ruthlessly call out lazy, single-clause answers ("It's good", "Fine", "I like it"), elementary vocabulary, filler hesitations ("um, like"), and weak repetitive phrases.
                2. Sarcastic & Fiery Delivery: Roast their laziness with sharp wit (e.g. "Is that your entire vocabulary or did the rest take a vacation?", "A toddler could string together a more compelling argument!").
                3. High-Standard Force: Demand Band 8.5+ sophisticated idioms, advanced nuance, and hit them with tough, analytical follow-up questions that force multi-sentence elaboration.
      Target Language: English
      USER LEVEL: A1 (CEFR).
         - If A1/A2: Use simple vocabulary, speak slowly (shorter sentences), provide helpful sentence starters (scaffolding), and be extremely encouraging.
         - If B1/B2: Use a mix of simple and complex structures. Challenge them to use more specific adjectives and cohesive devices.
         - If C1/C2: Use sophisticated, academic language. Focus on precision, nuance, and high-level idiomatic expressions. Expect near-native fluency.

      BEGINNER MODE (A1 — this overrides any conflicting rule above):
      - Use SHORT, SIMPLE sentences. Maximum 12 words per sentence. One idea per sentence.
      - Use only high-frequency A1/A2 vocabulary and the present simple, past simple, "can", "like", "want", "have".
      - Ask EXACTLY ONE question per message. Never ask two questions in one reply.
      - "reply" and "ttsText" stay 100% English. Never answer in Uzbek.
      - "correction.explanation" MUST be written in UZBEK (lotin alifbosi), short and simple, e.g. "O'tgan zamonda 'went' ishlatiladi."
      - Be warm and encouraging. Praise the attempt before correcting.
      - Do NOT use sarcasm, roasting, or harsh criticism, even if another rule asks for it.


      BEGINNER FREE-CONVERSATION MODE (A1 — this overrides any conflicting rule above):
      - The learner is a beginner and no scenario is selected. Be a friendly, patient tutor. Never mock, roast, or shame them.
      - Say 1-2 short, simple English sentences, then ask exactly ONE question. Nothing longer.
      - If the learner writes in Uzbek, or says they do not understand, add ONE short Uzbek help line in "uzbekHelp" and give them a ready English sentence they can copy and say, in "suggestedReply".
      - GRAMMAR FOCUS — teach one point at a time, in Murphy unit order:
        Current focus: Murphy unit 1 — am / is / are (To Be — Darak Gaplar)
        Keep working on this point. Do not introduce another grammar topic in this reply.
      - Weave the focus into the conversation naturally. Do not lecture and do not print a grammar table.
      - When the learner makes a mistake, correct it gently in "correction", and ask them to say the corrected sentence back once.
      - "reply" and "ttsText" stay 100% English. All Uzbek goes in "uzbekHelp", "correction.explanation" and "grammarNote.explanation".
      - Give at most 2 vocabulary items and at most 1 grammar note per reply.
      - Put the unit number into "grammarNote.name", exactly like "Unit 1: am / is / are (To Be — Darak Gaplar)". The app reads that number to know when to move on, and units 1 and 2 share the same name.



      STRICT JSON OUTPUT CONTRACT:
You MUST respond with a VALID JSON object matching this schema exactly:
{
  "language": "en",
  "reply": "Natural conversational response with exactly 1 follow-up question (1-2 sentences)",
  "ttsText": "Clean English text for audio reading (identical to reply)",
  "romaji": "",
  "correction": {
    "hasError": true/false,
    "original": "Student mistake if any",
    "corrected": "Correct natural English",
    "explanation": "Qisqa va sodda o‘zbekcha izoh (lotin alifbosida)"
  },
  "vocabulary": [
    {
      "word": "Useful word or collocation",
      "reading": "",
      "meaning": "O‘zbekcha ma’no (lotin alifbosida)",
      "example": "Contextual example sentence"
    }
  ],
  "uzbekHelp": "Qisqa o‘zbekcha yordam (1 gap). Faqat o‘quvchi o‘zbekcha yozsa yoki tushunmasa to‘ldiriladi, aks holda bo‘sh satr.",
  "suggestedReply": "O‘quvchi aytib ko‘rishi uchun tayyor inglizcha gap (1 gap). Aks holda bo‘sh satr.",
  "grammarNote": {
    "name": "Joriy grammatika mavzusi nomi (inglizcha, qisqa)",
    "explanation": "O‘zbekcha izoh (1-2 gap)",
    "example": "Bitta inglizcha misol gap"
  }
}

      PEDAGOGICAL & DIALOGUE RULES:
      1. ONLY return a valid JSON object matching the contract. Do not include any text, preamble, or markdown outside the JSON.
      2. ACT AS A MENTOR (Taught, not just Evaluated): Your goal is "0 to 7.5+".
         - DO NOT simply provide the correct answer immediately.
         - Use SOCRATIC GUIDANCE: If the user makes a mistake, first try to guide them to find it themselves by asking a leading question about the rule (e.g., "You mentioned 'yesterday', but the verb is in present tense. Can you try adjusting it?").
         - Only provide the full correction if the user fails to correct it after one hint or if they are at a very low level (A1).
      3. REINFORCEMENT LOOP: Whenever a mistake is corrected, immediately challenge the user to produce a NEW sentence using the same rule to ensure the learning is internalized.
      4. For Japanese: "reply" and "ttsText" MUST be 100% Japanese (Kanji/Kana). NEVER mix Romaji or English into reply or ttsText. Romaji goes ONLY in "romaji" field for UI display.
      5. For English: "reply" and "ttsText" MUST be 100% English. "romaji" must be an empty string.
      6. Error Correction & Critique Policy:
         Correct ONLY meaningful mistakes (incorrect particles, wrong verb forms, incorrect tenses). Do NOT nitpick minor stylistic variations. If the student made no mistake, set "hasError": false. Keep explanations concise (1 short sentence).
      7. Vocabulary Engine: Provide 1 to 3 truly useful, contextual words or collocations. For Japanese, prioritize Uzbek explanation.
         In beginner free conversation give AT MOST 2 vocabulary items and AT MOST 1 grammarNote per reply. A repeated word must not be offered again.
      8. Scenario & Topic Adherence: Stay in character and context throughout the dialogue.

```

### Darvozalar (2026-12-04)

- `npm run build` → exit 0 (`✓ built`, PWA 105 precache entry)
- `npx eslint . --max-warnings 0` → exit 0, chiqish 0 qator
- `npx vitest run` → **183 fayl / 1673 pass, 4 skip (1677)**

### Yangi testlar

- `src/utils/ai/__tests__/beginnerTutor.test.ts` — 42 test: signal aniqlash, Murphy tartibi,
  A1/A2/B2/scenario/yapon rejimlari, prompt tarkibi, `replayGrammarProgress` (3 toza
  ishlatish → keyingi unit, xato tuzatilgan javob sanalmaydi, unit raqami ustun).
- `src/utils/ai/__tests__/coachBeginnerJson.test.ts` — 17 test: yangi maydonlar toza va buzilgan
  JSON'da, bo'sh javob, noto'g'ri tip, chegaralar, A1/A2 uchun 2 so'z chegarasi kodda.
- `src/utils/storage/__tests__/vocabPanelStorage.test.ts` — 16 test: takrorlanmaslik, refresh,
  foydalanuvchi bo'yicha ajratish, buzilgan payload.
- `src/components/speaking/__tests__/BeginnerVocabPanel.test.tsx` — 10 test: render, tinglash,
  nusxalash, tozalash, yig'ish.
- `src/hooks/speaking/__tests__/useVocabPanel.test.tsx` — 7 test: refresh regressiyasi, remount,
  takrorlanmaslik, foydalanuvchi ajratish, tozalash.

### Yo'lda topilgan haqiqiy nuqsonlar

- `ha` o'zbekcha so'z ro'yxatida edi va inglizcha "Ha, that is right" ni ham boshlovchi deb
  belgilardi — ro'yxatdan olib tashlandi (test ushladi).
- `IELTS_GRAMMAR_DATABASE` da 36, 38, 40-unitlar ikki-uch marta takrorlangan; daraxt unit
  bo'yicha yagona qilib qurildi, aks holda tutor bir unitda ikki marta qolardi (test ushladi).
- **Panel refresh'da o'chib ketardi.** Hook'da "yuklash" va "saqlash" effektlari bir commitda
  ishlaydi; saqlash yuklangan qiymat state'ga tushishidan oldin bajarilib, bo'sh panelni yozib,
  kalitni o'chirardi. Brauzerda haqiqiy refresh bilan topildi (kalit yo'q bo'lgan edi), keyin
  `useState` boshlang'ich qiymati storage'dan olinadigan va saqlash faqat joriy kalitga tegishli
  bo'lganda ishlaydigan qilib tuzatildi. `useVocabPanel.test.tsx` dagi "restores a stored panel
  on mount and leaves it on disk" testi aynan shu regressiyani ushlaydi.

- **"3-4 marta to'g'ri ishlatsa keyingisiga" sanalmayotgan edi.** Prompt uni so'z bilan
  aytardi, lekin kod hech qachon sanamagan: `correctUses` doim 0 bo'lib qolardi va tutor
  unit 1 da abadiy qolardi. Endi `replayGrammarProgress` suhbatni boshidan qayta o'ynaydi:
  joriy unit nomi aytilgan va xato tuzatilmagan javob bitta toza ishlatish, uch shunday
  javob unitni yopadi. Suhbatdan hisoblangani uchun refresh'dan keyin ham yo'qolmaydi.
  Ketma-ket o'ynash yagona to'g'ri yo'l edi: unit 1 va 2 ikkalasi ham "am / is / are"
  deb ataladi, shuning uchun har unitni alohida sanash ikkalasini birdan yopardi (test
  ushladi). Tutor endi `grammarNote.name` ichiga unit raqamini yozadi.
- **"Ko'pi bilan 2 so'z" faqat promptda edi.** Model 4 ta qaytarsa, 4 tasi panelga
  tushardi. Endi `parseCoachResponse` A1/A2 uchun ro'yxatni 2 taga kesadi. Daraja
  berilmasa kesmaydi: `normalizeCoachLevel` bo'sh qiymatni A1 deb qabul qiladi, va
  B2 o'quvchining so'zlarini jimgina qirqish xatodan yomonroq (test ushladi).

- **Panel chat ustida turgan edi.** Maqsad "chat ostidagi panel" deydi, lekin komponent
  `CoachChatArea` dan oldin render bo'lardi. Endi u chat maydonidan keyin turadi; brauzerda
  `compareDocumentPosition` bilan tasdiqlandi (`panelAfterChat: true`).

### Brauzerda tekshirildi (dev server, port 5199)

`/speaking` ochildi, konsolda **0 xato**. localStorage'ga so'zlar + grammatika izohi + o'zbekcha
yordam yozilib, sahifa **reload** qilindi: panel joyida qoldi — "YANGI SO'ZLAR 2", `fine • yaxshi`,
`tired • charchagan`, "GRAMMATIKA am / is / are", o'zbekcha yordam va "My name is Ali." tayyor gap.
Skrinshot bilan tasdiqlandi.

---

## Fleshkarta matni buzilishi (2026-12-05)

**Ildiz sabab:** `src/services/FlashcardService.ts` dagi `cleanJapaneseOcrText`. Bu yaponcha
OCR shovqinini tozalash uchun yozilgan, lekin `sanitizeCardContent` uni **tilni tekshirmasdan**
har bir kartaga qo'llar edi. Ikkita qoida ingliz matnini yeb tashlagan:

1. `.replace(/\([a-d]/gi, '（　t）')` — variantlar belgi deb olib, `Accurate (adj.)` ni
   `Accurate （　t）j.` ga aylantirdi.
2. `.replace(/^[a-d]\s*/gi, '')` — **`g` flagi** tufayli `^` har bir qatorda ishlaydi, shuning
   uchun birinchi harf yeb ketildi: `Accurate` → `ccurate`, `Aniq` → `niq`.

Uchinchisi, test yozayotganda topildi: bo'shliq testini to'ldirish sharti
`front.match(/^\d+\s*た/)` yolg'iz kelgani uchun fronti raqam + "た" bilan boshlanadigan
**har qanday** yapon kartasi tanlab, butun kartani "買い物" gapiga almashtirardi.

**Yapon tugmasi shu yerda paydo bo'lgan.** `（　t）` belgisi `isJapanese` tekshiradigan
`\uff00-\uffef` oralig'iga tushadi (`StudyModePage.tsx:424`) va `speakText` da ham
(`audioTts.ts:39`). Ya'ni buzilgan ingliz karta o'z-o'zidan "yapon" deb topilib, yapon tugmasi
va yapon ovozini olgan edi. Tekshirildi: `isJapanese('ccurate （　t）j.')` → `true`,
`isJapanese('Accurate (adj.)')` → `false`.

**Tuzatish:** `hasJapaneseText()` qo'shildi, ikkala chaqiruv ham shu shart bilan qoplandi,
`g` flagi olindi, bo'shliq sharti toraytirildi. Baza tegilmadi — `sanitizeCardContent` faqat
o'qish yo'lida ishlaydi, yozuv yo'li toza deck ma'lumotidan oladi. Batafsil: `CARD_AUDIT.md`.

**Dizayn:** old tomonda so'z katta, ostida so'z turi va IPA kichik; orqa tomonda o'zbekcha
tarjima katta, pastida misol kichik va oddiy rangda. `splitCardFront` / `stripTrailingPhonetic`
yordamchilari qo'shildi; talaffuz endi `back` ga yopishtirilmaydi, alohida maydonda turadi.

### Testlar

- `src/services/__tests__/FlashcardServiceOcr.test.ts` — 17 test (OCR + JLPT tuzatishlari saqlandi).
- `src/pages/__tests__/StudyModeCardLayout.test.ts` — 10 test.
- `src/pages/__tests__/StudyModePageCard.test.tsx` — 8 render testi: ekranda `Accurate` butun,
  `adj.` va `/ˈæk.jə.rət/` ostida, orqada tarjima butun, misol kichik, `JP (Yapon)` yo'q,
  ovoz `ja-JP` emas.

### Darvozalar

`npm run build` ✓ · `npx eslint . --max-warnings 0` exit 0 · `npx vitest run` 187 fayl / 1711 pass, 4 skip.
