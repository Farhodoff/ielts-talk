# Audit — 2026-12-04

Branch `work/beginner-mode`, HEAD `576590f`, `main` = `520c14d`. Kod o'zgartirilmadi.
Har bir raqam shu audit paytida qayta ishga tushirilgan buyruqdan yoki `git`/fayl o'qishdan olingan.
`.env` o'qilmadi, production bazaga tegilmadi.

## 1. T1–T14 holati

**T11–T14 mavjud emas.** `TASKS.md` 51 qator, oxirgi task — T10. `TASKS.md`, `PROGRESS.md` va
`plan.md` bo'ylab `T11`/`T12`/`T13`/`T14` uchun **0 ta** moslik topildi. Shuning uchun bu auditda
"bajarildi/bajarilmadi" deb baholanmaydi — ular **tekshirilmadi, chunki ta'rifi yo'q**.

T1–T10: `TASKS.md` da **10 ta `[x]`**, **0 ta `[ ]`**, `[!]` yo'q.

| Task | Holat                   | Dalil                                                                                                                            |
| ---- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| T1   | bajarildi               | `88e6ab3` snapshot commit; `git status` toza; `.env` commitda yo'q                                                               |
| T2   | bajarildi               | `ef0925a`; build/lint/test o'tadi                                                                                                |
| T3   | bajarildi               | `b03b477`; `aiCoach.ts:662` `USER LEVEL: ${userLevel} (CEFR)`; `coachLevel.test.ts` 13 pass                                      |
| T4   | bajarildi               | `d5031b6`; `aiCoach.ts:512` `beginner && persona === 'roast' ? 'gentle'`; `coachBeginnerStyle.test.ts` 12 pass                   |
| T5   | bajarildi               | `851f7ca`; `aiCoach.ts:611` `getWeakItemsPromptSnippet(language, userId \|\| 'guest')`; `coachWeakItemsIsolation.test.ts` 5 pass |
| T6   | bajarildi, keyin ulandi | `0efde16` + `d553c0d`; `DailyBlockPlanCard` → `PersonalPlanPage.tsx:87`                                                          |
| T7   | bajarildi, keyin ulandi | `1f735ad` + `d553c0d`; `IeltsGrammarMaster.tsx:191` `recordMistake`                                                              |
| T8   | bajarildi               | `5ec74fb`; `SpeakingCoachPage.tsx:177,216`                                                                                       |
| T9   | qisman                  | migratsiya fayli bor, **bazaga qo'llanmagan**; kod qo'riqchisi `d553c0d` da qo'shildi                                            |
| T10  | bajarildi               | `9769ce8`; `GRAMMAR_COVERAGE.md` 76 mavzu; `grammarCoverageReport.test.ts` 9 pass                                                |

## 2. Darvozalar (qayta ishga tushirildi)

- `npm run build` → **exit 0**, `✓ built in 5.12s`
- `npx eslint . --max-warnings 0` → **exit 0**, chiqish 0 qator
- `npx vitest run` → **exit 0**, **173 fayl / 1527 test pass, 4 skip**

## 3. Git

- Branch: `work/beginner-mode`; `main` = `520c14d` (tegilmagan, push yo'q, deploy yo'q)
- `main..HEAD`: **15 commit**
- Commit qilinmagan: **1 fayl** — `public/version.json` (faqat `buildTime`/`builtAt`, build skripti yozadi)
- Commitlarda haqiqiy `.env` yo'q; faqat `.env.example` kuzatiladi

## 4. A1 daraja AI tutor promptiga yetib boryaptimi

**Ha.** Zanjir to'liq va uzluksiz:

`LearningProgressionService.getCurrentLevel(user?.id, 'en')` → `normalizeCoachLevel()` →
`SpeakingCoachPage.tsx:155` `userLevel` → `useCoachDialogue.ts:193,213` → `converseWithCoachStructured` /
`aiVoiceStream` → `buildCoachPrompts(userLevel)` → `aiCoach.ts:662` `USER LEVEL: A1 (CEFR)`.

Fallback A1: `aiCoach.ts:466,487` — noma'lum qiymat A1 ga tushadi, B2 emas.
Isbot: `coachLevel.test.ts` (13) + `coachBeginnerStyle.test.ts` (12) = **25 pass** (qayta ishga tushirildi).

## 5. Kunlik 60 daqiqalik reja, takrorlash, suhbat tarixi

- **60 daqiqalik reja — ishlaydi.** Brauzerda `/personal-plan?preview=true` da "Bugungi 60 daqiqa"
  kartasi chizildi, **60 / 60 daqiqa**, besh blok: Takrorlash 10, Grammatika 20, Mashq 15,
  So'z va tinglash 10, AI suhbat 5. Har blokda "Boshlash" havolasi.
- **Takrorlash (1/3/7) — kod ulangan, lekin brauzerda takrorlash holati ko'rilmadi.** Xato javob
  `GrammarReviewStorage.recordMistake()` ni chaqiradi, karta jadvalni o'qiydi. Sanalar test bilan
  qo'riqlangan (`GrammarReviewSchedule.test.ts` 14, `grammarReviewStorage.test.ts` 12).
  Brauzerda haqiqiy xato javob berilmadi — TAKRORLASH belgisi ko'z bilan tasdiqlanmadi.
- **Suhbat tarixi — ishlaydi.** `/speaking?preview=true` da localStorage'ga probe xabar yozildi,
  sahifa yangilandi, xabar ekranda qoldi (`AUDIT-PROBE-MESSAGE`). Probe keyin o'chirildi.

## 6. Yangi darslar va PDFlar

- **Yangi darslar: 105 mavzu bloki** — `firstFiveSpeaking.ts` 10, `nextSpeakingLessons.ts` 15,
  `speakingLessons21To60.ts` 80. `englishA1.ts` +6 933 qator. Manifestda jami **259** dars.
- **Bu darslar men yozganim emas:** to'rttasi ham bitta commitda — `88e6ab3` (T1 snapshot).
  T1–T10 ichida curriculum fayllariga tegilmagan.
- **PDFlar commit qilinmagan:** `git ls-files | grep -c '\.pdf$'` → **0**. Diskda 3 PDF bor,
  `.gitignore:83` da `*.pdf`.
- **PDF matni ko'chirilganmi — qisman tekshirildi.** `GRAMMAR_COVERAGE.md` uchun
  `grammarCoverageReport.test.ts:97` "does not reproduce book text" testi `explanation`,
  `uzbekMeaning`, `ieltsRelevance` va misol gaplarning hisobotda yo'qligini tekshiradi — **9 pass**.
  Curriculum fayllarida PDF belgilari (`Essential Grammar in Use`, sahifa raqamlari) qidirildi:
  faqat `sampleCurriculum.ts:208,219` da "Raymond Murphy Unit 2" havolasi bor — bu eski fayl,
  T1–T10 da o'zgarmagan. **To'liq matn solishtiruvi qilinmadi** (PDF OCR bilan dars matnini
  taqqoslash bu auditda bajarilmadi) — bu qism **tekshirilmadi**.

## 7. speaking_sessions migratsiyasi

- Fayl bor: `supabase/migrations/20261203000000_close_anon_speaking_sessions.sql`, 5 000 bayt,
  commit `8147fac`.
- **Bazaga qo'llanmagan.** Repo ichida qo'llanganlik belgisi yo'q; `supabase db push` yoki
  `migration repair` bajarilmadi. Buni production bazadan tekshirish bu auditda **qilinmadi**
  (production bazaga tegish taqiqlangan).
- Test: `speakingSessionsAnonPolicy.test.ts` — **11 pass** (fayl matnini tekshiradi, bazani emas).
- Kod tomoni: `ScenarioService` va `useSessions` endi egasi yo'q qator yozmaydi (`d553c0d`).

## 8. `[!]` va o'tkazib yuborilgan ishlar

- `[!]` **yo'q** — hech bir task 3 urinishda yiqilmagan.
- O'tkazib yuborilgan/bajarilmagan: **T11–T14 ta'rifi yo'q**, shuning uchun bajarilmagan.
- T9 ning "bazaga qo'llash" qismi ataylab bajarilmagan (TASKS.md qoidasi: faqat fayl).

## 9. Brauzerda tekshirilmagan qismlar

Tekshirildi (dev server `:5199`, `?preview=true`):
`/personal-plan` (60 daqiqa kartasi), `/ielts?tab=grammar` (76 dars, 350 test), `/speaking` (T8 tiklash).

Tekshirilmadi:

- **Autentifikatsiya oqimi** — haqiqiy login yo'q; hamma sahifa `?preview=true` mock sessiyasi bilan
  ochildi. Haqiqiy foydalanuvchi bilan RLS, profil va daraja manbai sinalmadi.
- **`/personal-plan` himoyasiz holatda** `/` ga qaytaradi (`UnauthRouter.tsx:51` `path="*"`),
  `/ielts` esa ochiladi. Bu kod bo'yicha kutilgan, lekin login qilgan foydalanuvchi bilan
  tasdiqlanmadi.
- **Grammatikada xato javob → TAKRORLASH belgisi** ko'z bilan ko'rilmadi.
- **AI suhbat, ovoz, TTS** — tashqi provayder chaqiruvi sinalmadi.
- **Mobil/o'lcham** — telefon va planshet ko'rinishi tekshirilmadi.
- Konsolda 4 xato: `flashcards` RLS (`new row violates row-level security policy`) — preview mock
  token bilan kutilgan, lekin haqiqiy sessiyada takrorlanishi tekshirilmadi.

## 10. Eng muhim 3 muammo

1. **`speaking_sessions` himoyasi hali kuchda emas.** Migratsiya fayl bor, kod tayyor, lekin
   anon SELECT/INSERT bazada ochiq. Fayl qo'llanmaguncha teshik yopilmaydi. Qaror sizniki.
2. **Grammatika unit raqami nomuvofiqligi.** 46 mavzudan **35 tasida** `id` dagi Murphy unit raqami
   sarlavhadagi "Unit N" bilan mos kelmaydi (`GRAMMAR_COVERAGE.md:110` atrofida hujjatlashtirilgan;
   `33,34,35,36,38,40` ikki mavzuda). Reja `id` bo'yicha tartiblaydi, foydalanuvchi ekranda boshqa
   raqam ko'radi. Tuzatilmagan.
3. **Brauzer isboti faqat mock sessiya bilan.** 60 daqiqalik karta va suhbat tarixi ko'rildi, lekin
   haqiqiy login, RLS, AI chaqiruvi va mobil ko'rinish sinalmadi. Ya'ni "ishlaydi" degan xulosa
   hozircha preview rejimiga tayanadi.
