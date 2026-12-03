# ielts_talk: vazifalar

## Qoidalar (har bir task uchun)

- Faqat `work/beginner-mode` branchida ishla. main'ga o'tma, push va deploy qilma.
- Production bazaga tegma. Migratsiyani faqat fayl sifatida yoz.
- .env faylini o'qima va commit qilma.
- Fayllarni o'chirma, `git reset --hard` va `git clean` ishlatma.
- Bir vaqtda bitta task. Tartib bilan bajar.
- Har taskdan keyin: `npm run build`, `npx eslint . --max-warnings 0`, `npx vitest run`.
  Uchalasi o'tsa: commit qil, `[x]` qo'y, PROGRESS.md ga 2-3 qator yoz.
- Bir task 3 urinishda o'tmasa: `[!]` qo'y, sababini PROGRESS.md ga yoz va to'xta.
- Testni o'chirib yoki o'tkazib yuborib "o'tdi" qilma.

## 1-bosqich: asosni tuzatish

- [ ] T1. Commit qilinmagan o'zgarishlarni saqlash: `work/beginner-mode` branch och.
      `.perch/` ni .gitignore ga qo'sh. Fayllarda maxfiy kalit yo'qligini tekshirib commit qil.
      Tayyor: `git status` toza. (Build bu paytda yiqilishi normal.)
- [ ] T2. AuthPage.tsx dagi ishlatilmagan importni tuzat. Avval parol tiklashda bu funksiya
      kerak bo'lib, chaqirilmay qolganmi, tekshir.
      Tayyor: build, lint, test o'tadi.
- [ ] T3. Foydalanuvchi darajasini AI tutorga uzat (profil/diagnostika -> SpeakingCoachPage ->
      converseWithCoachStructured -> buildCoachPrompts). Hardcoded B2 qolmasin,
      daraja noma'lum bo'lsa A1.
      Tayyor: A1 uchun promptda "USER LEVEL: A1" borligini tekshiruvchi test o'tadi.
- [ ] T4. A1/A2 uchun tutor uslubi: standart persona "gentle" ("roast" emas), inglizcha gaplar
      qisqa va sodda, `correction.explanation` o'zbek tilida, bitta xabarda bitta savol.
      `reply` va `ttsText` inglizcha qoladi. Yapon tili rejimi o'zgarmasin.
      Tayyor: A1 va B2 promptlari uchun testlar o'tadi.
- [ ] T5. getWeakItemsPromptSnippet ga to'g'ri userId uzat.
      Tayyor: boshqa foydalanuvchi xatolari promptga tushmasligini tekshiruvchi test o'tadi.

## 2-bosqich: kunlik o'rganish

- [ ] T6. Mavjud reja servislarini ishlatib (yangisini yozmasdan) 60 daqiqalik kunlik reja:
      10 takrorlash, 20 grammatika (1 mavzu), 15 mashq, 10 so'z va tinglash, 5 AI suhbat.
      Mavzular murphy unit tartibida. AI ishlamasa ham reja chiqsin.
      Tayyor: reja tarkibi va jami 60 daqiqa test bilan tekshirilgan.
- [ ] T7. Takrorlash: xato qilingan grammatika mavzusi 1, 3, 7 kundan keyin rejaga qaytsin.
      Tayyor: sanalar bo'yicha testlar o'tadi.
- [ ] T8. Suhbat tarixi sahifa yangilanganda yo'qolmasin (localStorage, foydalanuvchi bo'yicha
      alohida, oxirgi 50 xabar).
      Tayyor: saqlash va tiklash testi o'tadi.
- [ ] T9. speaking_sessions uchun anonim SELECT/INSERT siyosatini yopadigan migratsiya FAYLI yoz.
      Avval kodda anonim yozish ishlatiladimi, tekshir va PROGRESS.md ga yoz. Bazaga qo'llama.
      Tayyor: migratsiya fayli va tushuntirish bor.
- [ ] T10. Grammatika qamrovi hisoboti: GRAMMAR_COVERAGE.md ga 76 mavzuni unit raqami,
      daraja va quiz soni bilan yoz. Yetishmayotgan unit raqamlarini ko'rsat.
      Kitob matnini ko'chirma.
      Tayyor: fayl bor, 76 mavzu ham unda.
