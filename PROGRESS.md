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
