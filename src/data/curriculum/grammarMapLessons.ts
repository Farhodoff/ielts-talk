/**
 * GRAMMAR_MAP.md — the five lowest-numbered units the map marked "yo'q" or "qisman".
 *
 * Those units are 22, 23, 24, 25 and 26. The A1 curriculum already carries a lesson for
 * each of them, but each lesson had one worked example and three exercises. This module
 * gives every one of them the same shape as `firstFiveLessons.ts`: a plain Uzbek
 * explanation, five worked examples, ten exercises with an answer and a reason, and a
 * five-question test.
 *
 * Everything here is written fresh for this app. No book text, examples or exercises are
 * copied: the Murphy unit number is only used to name the grammar point.
 *
 * `applyGrammarMapLessons` rewrites the learn/practice/test steps in place. Lesson ids and
 * step ids stay exactly as they were, so saved progress still resolves.
 */
import type { Lesson, LessonStep, PracticeExercise, TestQuestion } from '../../types/lesson';

interface Example {
  sentence: string;
  translation: string;
  note: string;
}

interface LessonContent {
  /** One plain-Uzbek paragraph: what the point is and when to use it. */
  explanation: string;
  /** Three short rules the learner can hold in their head. */
  keyPoints: string[];
  /** Exactly five worked examples, each with why it is built that way. */
  examples: Example[];
  /** Exactly ten exercises: prompt, options, answer index, reason. */
  exercises: [string, string[], number, string][];
  /** Exactly five test questions, separate from the practice set. */
  test: [string, string[], number, string][];
}

const CONTENT: Record<string, LessonContent> = {
  // ── Unit 22 — is being done / has been done (passive 2) ─────────────────────
  'en-a1-u1-passive-continuous-perfect': {
    explanation:
      'Passivning birinchi ko‘rinishi “is done / was done” edi — oddiy hozirgi va o‘tgan zamon. Bu darsda passivning ikki chuqarroq shakli bor. Birinchisi: ish hozir yoki o‘tmishda davom etayotgan bo‘lsa, “being” qo‘shiladi — is being done, was being done. Ikkinchisi: ish allaqachon tugagan va uning natijasi muhim bo‘lsa, “been” qo‘shiladi — has been done, had been done. Ikkalasida ham fe’lning uchinchi shakli (V3) ishlatiladi, chunki gapda ishni bajaruvchi emas, ishning bajarilgan obyekti egaga aylanadi.',
    keyPoints: [
      'Davom etayotgan passiv: am/is/are being + V3, was/were being + V3.',
      'Tugagan natija passivi: have/has been + V3, had been + V3.',
      '“Being” va “been” dan keyin doim fe’lning uchinchi shakli keladi.',
    ],
    examples: [
      {
        sentence: 'The road is being repaired this week.',
        translation: 'Yo‘l shu hafta ta’mirlanmoqda.',
        note: 'Ish hozir davom etmoqda, shuning uchun is being + V3.',
      },
      {
        sentence: 'The letters have been sent already.',
        translation: 'Xatlar allaqachon yuborilgan.',
        note: 'Natija hozir muhim, shuning uchun have been + V3.',
      },
      {
        sentence: 'When I arrived, the room was being cleaned.',
        translation: 'Men kelganimda xona tozalanayotgan edi.',
        note: 'O‘tmishda davom etayotgan passiv: was being + V3.',
      },
      {
        sentence: 'The bridge had been built before the flood.',
        translation: 'Ko‘prik suv toshqinidan oldin qurilgan edi.',
        note: 'O‘tmishdan ham oldingi natija: had been + V3.',
      },
      {
        sentence: 'Your order is being prepared now.',
        translation: 'Buyurtmangiz hozir tayyorlanmoqda.',
        note: '“order” birlik, shuning uchun is being, are being emas.',
      },
    ],
    exercises: [
      [
        'The road ___ repaired this week.',
        ['is being', 'is been', 'being'],
        0,
        'Davom etayotgan passiv: is being + fe’lning uchinchi shakli.',
      ],
      [
        'The letters ___ sent already.',
        ['have being', 'have been', 'has been'],
        1,
        '“letters” ko‘plik, shuning uchun have been + V3.',
      ],
      [
        'When I arrived, the room ___ cleaned.',
        ['was being', 'was been', 'were being'],
        0,
        '“room” birlik va o‘tmishda davom etgan: was being + V3.',
      ],
      [
        'The bridge ___ built before the flood.',
        ['had been', 'has been', 'was being'],
        0,
        'Toshqindan oldingi natija: had been + V3.',
      ],
      [
        'Your order ___ prepared now.',
        ['is being', 'is been', 'are being'],
        0,
        '“order” birlik: is being + V3.',
      ],
      [
        'Qaysi gap passiv shaklda to‘g‘ri?',
        ['The house is being painted.', 'The house is being paint.', 'The house being painted is.'],
        0,
        '“being” dan keyin fe’lning uchinchi shakli keladi: painted.',
      ],
      [
        'The results ___ announced yet.',
        ["haven't been", "hasn't been", "didn't been"],
        0,
        '“results” ko‘plik va “yet” bilan: haven’t been + V3.',
      ],
      [
        'A new school ___ built in our district these days.',
        ['is being', 'is been', 'has being'],
        0,
        '“these days” — hozir davom etmoqda, shuning uchun is being.',
      ],
      [
        'The car ___ repaired when I called.',
        ['was being', 'were being', 'has been'],
        0,
        '“car” birlik, o‘tmishda davom etgan: was being + V3.',
      ],
      [
        'Qaysi gap passiv?',
        ['The chef cooked the soup.', 'The soup was cooked by the chef.', 'The chef is cooking.'],
        1,
        'Passivda ishni bajaruvchi emas, natija egasi gapning egasi bo‘ladi.',
      ],
    ],
    test: [
      [
        'The documents ___ checked at the moment.',
        ['are being', 'are been', 'being'],
        0,
        '“documents” ko‘plik, ish hozir davom etmoqda: are being + V3.',
      ],
      [
        'The window ___ broken by the storm last night.',
        ['was', 'has been', 'is being'],
        0,
        '“last night” — tugagan o‘tmish, oddiy o‘tgan zamon passivi: was broken.',
      ],
      [
        'She ___ invited to the party, so she is coming.',
        ['has been', 'is being', 'was being'],
        0,
        'Natija hozir amal qilmoqda: has been + V3.',
      ],
      [
        'The building ___ renovated since May.',
        ['has been', 'is being', 'was being'],
        0,
        '“since May” — hozirgacha davom etgan natija: has been + V3.',
      ],
      [
        'Qaysi gap passiv EMAS?',
        [
          'The letter was written.',
          'The letter is being written.',
          'The letter arrived yesterday.',
        ],
        2,
        '“arrived” o‘z-o‘zidan bo‘lgan ish, obyekti yo‘q — passivga aylanmaydi.',
      ],
    ],
  },

  // ── Unit 23 — be / have / do in present and past tenses ─────────────────────
  'en-a1-u1-auxiliary-be-have-do': {
    explanation:
      'Ingliz tilida uchta yordamchi fe’l bor: be, have, do. Ular gapda mustaqil ma’no bermaydi, balki zamon yasashga yordam beradi. “Be” (am/is/are/was/were) davomiy zamonni yasaydi — be + fe’lning -ing shakli — va passivni yasaydi — be + V3. “Have” (have/has/had) perfect zamonni yasaydi — have + V3. “Do” (do/does/did) esa oddiy zamonlarda savol va inkol uchun ishlatiladi. Muhim narsa: bu uchtasi asosiy fe’l ham bo‘la oladi — “She has a car” da have mustaqil fe’l, “She has finished” da esa yordamchi.',
    keyPoints: [
      'be + -ing = davomiy zamon; be + V3 = passiv.',
      'have/has + V3 = perfect zamon.',
      'do/does/did — savol va inkolda yordamchi; lekin “do your homework” da asosiy fe’l.',
    ],
    examples: [
      {
        sentence: 'She is working now.',
        translation: 'U hozir ishlayapti.',
        note: 'be + -ing — hozir davom etayotgan ish.',
      },
      {
        sentence: 'They have finished the task.',
        translation: 'Ular vazifani tugatdi.',
        note: 'have + V3 — natija hozir muhim.',
      },
      {
        sentence: 'Do you like tea?',
        translation: 'Choy yoqadimi?',
        note: 'Oddiy zamonda savol “do” bilan boshlanadi.',
      },
      {
        sentence: "He didn't come yesterday.",
        translation: 'U kecha kelmadi.',
        note: 'O‘tgan zamonda inkol: did + not + fe’lning birinchi shakli.',
      },
      {
        sentence: 'She has a car.',
        translation: 'Uning mashinasi bor.',
        note: 'Bu yerda “have” asosiy fe’l — “ega bo‘lmoq” ma’nosida.',
      },
    ],
    exercises: [
      ['She ___ working now.', ['is', 'has', 'does'], 0, 'Davomiy zamon uchun be: is + -ing.'],
      ['They ___ finished the task.', ['have', 'are', 'do'], 0, 'Perfect uchun have + V3.'],
      ['___ you like tea?', ['Do', 'Are', 'Have'], 0, 'Oddiy zamonda savol “Do” bilan.'],
      [
        'He ___ come yesterday.',
        ["didn't", "doesn't", "isn't"],
        0,
        'O‘tgan zamon inkoli: didn’t + fe’lning birinchi shakli.',
      ],
      ['She ___ a car.', ['has', 'is', 'does'], 0, '“Ega bo‘lmoq” ma’nosida have asosiy fe’l.'],
      [
        '___ she a teacher?',
        ['Is', 'Does', 'Has'],
        0,
        '“Be” asosiy fe’l bo‘lsa, savol “Is” bilan.',
      ],
      ['We ___ watching a film.', ['are', 'have', 'do'], 0, '“we” ko‘plik: are + -ing.'],
      ['I ___ seen this film before.', ['have', 'am', 'do'], 0, 'Perfect: have + V3.'],
      [
        'Qaysi gapda “do” asosiy fe’l?',
        ['Do your homework.', 'Do they want tea?', "I don't know."],
        0,
        '“Do your homework” da do — “bajarmoq” ma’nosidagi asosiy fe’l.',
      ],
      [
        'They ___ not arrive on time.',
        ['did', 'were', 'had'],
        0,
        'O‘tgan zamon inkoli: did not + fe’lning birinchi shakli.',
      ],
    ],
    test: [
      ['He ___ reading a book.', ['is', 'has', 'does'], 0, 'Davomiy zamon: is + -ing.'],
      ['We ___ lived here since 2020.', ['have', 'are', 'do'], 0, 'Perfect: have + V3.'],
      ['___ they finished?', ['Have', 'Are', 'Do'], 0, 'Perfect savoli “Have” bilan boshlanadi.'],
      [
        'She ___ not like coffee.',
        ['does', 'is', 'has'],
        0,
        'Oddiy zamon inkoli: does not + fe’l.',
      ],
      [
        'Qaysi gapda “be” asosiy fe’l?',
        ['She is tired.', 'She is running.', 'She is gone.'],
        0,
        '“tired” — sifat, shuning uchun “is” bu yerda mustaqil ma’no beradi.',
      ],
    ],
  },

  // ── Unit 24 — Regular and irregular verbs ──────────────────────────────────
  'en-a1-u1-regular-irregular-verbs': {
    explanation:
      'Ingliz fe’llari o‘tgan zamon shaklini ikki xil yasaydi. To‘g‘ri (regular) fe’llarga -ed qo‘shiladi: work → worked, play → played. Noto‘g‘ri (irregular) fe’llar esa o‘z shakliga ega va ularni yodlash kerak: go → went → gone, write → wrote → written. Har bir fe’lning uch shakli bor: birinchi shakl (V1) lug‘atdagi ko‘rinish, ikkinchi shakl (V2) o‘tgan zamon, uchinchi shakl (V3) perfect va passiv uchun. Imlo qoidalariga e’tibor bering: “stop” → “stopped” (oxirgi undosh ikkilanadi), “study” → “studied” (y → ied).',
    keyPoints: [
      'To‘g‘ri fe’l: V1 + -ed (work → worked).',
      'Noto‘g‘ri fe’l: V1 → V2 → V3 o‘z shakllari bilan (go → went → gone).',
      'V2 — o‘tgan zamon, V3 — perfect va passiv uchun.',
    ],
    examples: [
      {
        sentence: 'I worked late yesterday.',
        translation: 'Men kecha kech ishladim.',
        note: 'To‘g‘ri fe’l: work + ed.',
      },
      {
        sentence: 'She went to Samarkand last week.',
        translation: 'U o‘tgan hafta Samarqandga ketdi.',
        note: 'Noto‘g‘ri fe’l: go ning ikkinchi shakli went.',
      },
      {
        sentence: 'They have eaten already.',
        translation: 'Ular allaqachon ovqatlangan.',
        note: 'Perfect uchun uchinchi shakl: eat → eaten.',
      },
      {
        sentence: 'He stopped the car.',
        translation: 'U mashinani to‘xtatdi.',
        note: '“stop” da oxirgi undosh ikkilanadi: stopped.',
      },
      {
        sentence: 'We have bought a new flat.',
        translation: 'Biz yangi kvartira sotib oldik.',
        note: 'buy → bought — ikkinchi va uchinchi shakli bir xil.',
      },
    ],
    exercises: [
      ['I ___ late yesterday.', ['worked', 'work', 'working'], 0, 'O‘tgan zamon: work + ed.'],
      [
        'She ___ to Samarkand last week.',
        ['went', 'goed', 'gone'],
        0,
        '“go” noto‘g‘ri fe’l, ikkinchi shakli went.',
      ],
      [
        'They have ___ already.',
        ['eaten', 'ate', 'eat'],
        0,
        'Perfect uchun uchinchi shakl: eaten.',
      ],
      ['He ___ the car.', ['stopped', 'stoped', 'stop'], 0, '“stop” da oxirgi undosh ikkilanadi.'],
      [
        'We have ___ a new flat.',
        ['bought', 'buyed', 'buy'],
        0,
        '“buy” noto‘g‘ri fe’l, uchinchi shakli bought.',
      ],
      [
        'Qaysi fe’l to‘g‘ri (regular)?',
        ['play', 'go', 'take'],
        0,
        '“play” → played: -ed bilan yasaladi.',
      ],
      [
        '“write” fe’lining o‘tgan zamon shakli qaysi?',
        ['wrote', 'writed', 'written'],
        0,
        '“wrote” — ikkinchi shakl; “written” esa uchinchi shakl.',
      ],
      [
        '“see” fe’lining uchinchi shakli qaysi?',
        ['seen', 'saw', 'seed'],
        0,
        'see → saw → seen: uchinchi shakl “seen”.',
      ],
      [
        'She has ___ her keys.',
        ['lost', 'losed', 'lose'],
        0,
        '“lose” noto‘g‘ri: lose → lost → lost.',
      ],
      [
        'Qaysi gapda fe’l to‘g‘ri shaklda?',
        ['I goed home.', 'I went home.', 'I gone home.'],
        1,
        'O‘tgan zamonda “go” ning ikkinchi shakli ishlatiladi: went.',
      ],
    ],
    test: [
      [
        'He ___ football yesterday.',
        ['played', 'play', 'plaied'],
        0,
        '“play” + ed, y o‘zgarmaydi.',
      ],
      [
        '“speak” fe’lining uchinchi shakli qaysi?',
        ['spoken', 'spoke', 'speaked'],
        0,
        'speak → spoke → spoken.',
      ],
      ['They have ___ the window.', ['broken', 'broke', 'breaked'], 0, 'Perfect: break → broken.'],
      ['She ___ a letter last night.', ['wrote', 'written', 'writed'], 0, 'O‘tgan zamon: wrote.'],
      ['Qaysi fe’l noto‘g‘ri (irregular)?', ['take', 'walk', 'watch'], 0, 'take → took → taken.'],
    ],
  },

  // ── Unit 25 — I used to... ─────────────────────────────────────────────────
  'en-a1-u1-used-to': {
    explanation:
      '“Used to” o‘tmishdagi odatni yoki holatni aytadi — o‘sha paytda shunday edi, endi esa yo‘q. Tuzilishi sodda: used to + fe’lning birinchi shakli. Inkor va savolda “did” kelganda “used” o‘zining -d harfini yo‘qotadi: didn’t use to, Did you use to...? Buni “be used to” bilan aralashtirmang: “be used to + -ing” butunlay boshqa ma’no beradi — biror narsaga o‘rganib qolgan degani, va u hozirgi zamonda ham ishlatiladi.',
    keyPoints: [
      'used to + V1 — o‘tmishdagi odat, hozir davom etmaydi.',
      'Inkor va savolda: didn’t use to / Did you use to...? — “used” emas, “use”.',
      '“be used to + -ing” boshqa tuzilma: o‘rganib qolgan.',
    ],
    examples: [
      {
        sentence: 'I used to play football when I was a child.',
        translation: 'Bolaligimda futbol o‘ynardim.',
        note: 'used to + V1: o‘tmishdagi odat, endi o‘ynamayman.',
      },
      {
        sentence: 'She used to live in Tashkent.',
        translation: 'U ilgari Toshkentda yashagan.',
        note: 'Endi yashamaydi degan ma’no ham shu tuzilmada keladi.',
      },
      {
        sentence: "We didn't use to have a car.",
        translation: 'Ilgari mashinamiz yo‘q edi.',
        note: 'Inkolda “did” bor, shuning uchun “use to” — d tushib qoladi.',
      },
      {
        sentence: 'Did you use to walk to school?',
        translation: 'Maktabga piyoda borardingmi?',
        note: 'Savolda ham “did” bor: use to.',
      },
      {
        sentence: 'He is used to getting up early.',
        translation: 'U erta turishga o‘rganib qolgan.',
        note: 'Bu boshqa tuzilma: be used to + -ing, hozirgi odat.',
      },
    ],
    exercises: [
      [
        'I ___ play football when I was a child.',
        ['used to', 'use to', 'am used to'],
        0,
        'O‘tmishdagi odat: used to + fe’lning birinchi shakli.',
      ],
      ['She ___ live in Tashkent.', ['used to', 'uses to', 'use to'], 0, '“used to” o‘zgarmaydi.'],
      [
        'We ___ have a car.',
        ["didn't use to", "didn't used to", "don't used to"],
        0,
        '“did” bor, shuning uchun “use to” — d tushadi.',
      ],
      [
        '___ you use to walk to school?',
        ['Did', 'Do', 'Were'],
        0,
        'O‘tmish haqida savol: Did + use to.',
      ],
      [
        'He is used to ___ up early.',
        ['getting', 'get', 'got'],
        0,
        '“be used to” dan keyin -ing shakli keladi.',
      ],
      [
        'Qaysi gap odat tugaganini bildiradi?',
        ['I used to smoke.', 'I am used to smoking.', 'I smoke.'],
        0,
        '“used to” — ilgari shunday edi, endi yo‘q.',
      ],
      ['They ___ to live in the village.', ['used', 'use', 'using'], 0, 'Darak gapda “used to”.'],
      [
        'She ___ to like coffee, but now she does.',
        ["didn't use", "didn't used", "doesn't use"],
        0,
        'Inkolda “didn’t use to” — “used” emas.',
      ],
      [
        'I am used to ___ in a noisy city.',
        ['living', 'live', 'lived'],
        0,
        '“be used to” + -ing: living.',
      ],
      [
        'Qaysi gapda “used to” to‘g‘ri ishlatilgan?',
        ['Did you used to play?', 'Did you use to play?', 'Do you used to play?'],
        1,
        '“did” bilan “use to” keladi, “used to” emas.',
      ],
    ],
    test: [
      [
        'My father ___ work in a factory.',
        ['used to', 'use to', 'is used to'],
        0,
        'O‘tmishdagi odat: used to.',
      ],
      ['I ___ to eat sweets, but I stopped.', ['used', 'use', 'am used'], 0, 'Darak gap: used to.'],
      ['Did she ___ to have long hair?', ['use', 'used', 'using'], 0, '“Did” bilan “use to”.'],
      ['We are used to ___ here.', ['working', 'work', 'worked'], 0, '“be used to” + -ing.'],
      [
        'Qaysi gap faqat o‘tmish haqida?',
        ['I used to ride a bike.', 'I am used to riding a bike.', 'I ride a bike.'],
        0,
        'Faqat “used to” o‘tmishdagi tugagan odatni bildiradi.',
      ],
    ],
  },

  // ── Unit 26 — What are you doing tomorrow? ─────────────────────────────────
  'en-a1-u1-future-arrangements': {
    explanation:
      'Kelasi zamonni faqat “will” bilan aytish shart emas. Agar ish oldindan kelishilgan bo‘lsa — chipta olingan, uchrashuv belgilangan, odamlar gaplashib bo‘lgan bo‘lsa — present continuous ishlatiladi: am/is/are + fe’lning -ing shakli, va gapda albatta kelasi vaqt belgisi bo‘ladi (tomorrow, next week, on Friday). Farqi shu: “going to” niyatni aytadi, present continuous esa allaqachon kelishilgan rejani. “I am going to meet Aziz” — niyat bor; “I am meeting Aziz at ten” — uchrashuv allaqachon kelishilgan.',
    keyPoints: [
      'Kelishilgan reja: am/is/are + -ing + kelasi vaqt belgisi.',
      'Vaqt belgisi shart: tomorrow, next week, on Friday, tonight.',
      '“going to” — niyat; present continuous — kelishilgan uchrashuv.',
    ],
    examples: [
      {
        sentence: 'I am meeting Aziz tomorrow.',
        translation: 'Ertaga Aziz bilan uchrashaman.',
        note: 'Uchrashuv kelishilgan, shuning uchun present continuous.',
      },
      {
        sentence: 'What are you doing on Friday?',
        translation: 'Juma kuni nima qilasan?',
        note: 'Savol shakli: are + ega + -ing.',
      },
      {
        sentence: 'She is flying to Istanbul next week.',
        translation: 'U kelasi hafta Istanbulga uchadi.',
        note: 'Chipta olingan — aniq reja.',
      },
      {
        sentence: 'We are not working this weekend.',
        translation: 'Bu dam olish kunlari ishlamaymiz.',
        note: 'Inkor: are not + -ing.',
      },
      {
        sentence: 'They are getting married in June.',
        translation: 'Ular iyunda turmush qurishadi.',
        note: 'Aniq sana bilan belgilangan voqea.',
      },
    ],
    exercises: [
      [
        'I ___ Aziz tomorrow.',
        ['am meeting', 'meet', 'am meet'],
        0,
        'Kelishilgan reja: am + -ing.',
      ],
      ['What ___ you doing on Friday?', ['are', 'do', 'is'], 0, '“you” bilan are: are you doing.'],
      [
        'She ___ to Istanbul next week.',
        ['is flying', 'flies', 'is fly'],
        0,
        '“she” birlik: is + flying.',
      ],
      [
        'We ___ working this weekend.',
        ['are not', 'do not', 'is not'],
        0,
        '“we” ko‘plik, inkor: are not + -ing.',
      ],
      [
        'They ___ married in June.',
        ['are getting', 'get', 'are get'],
        0,
        '“they” ko‘plik: are + getting.',
      ],
      [
        'Qaysi gap kelishilgan reja haqida?',
        ['I am seeing the doctor tomorrow.', 'I see the doctor every week.', 'I saw the doctor.'],
        0,
        'Kelasi vaqt belgisi + -ing = kelishilgan reja.',
      ],
      ['___ he coming to the party?', ['Is', 'Does', 'Has'], 0, 'Savol: Is + ega + -ing.'],
      [
        'I ___ dinner with my family tonight.',
        ['am having', 'have', 'am have'],
        0,
        '“tonight” bilan kelishilgan reja: am having.',
      ],
      [
        'Qaysi vaqt belgisi present continuous bilan kelasi zamonni bildiradi?',
        ['next Monday', 'every Monday', 'last Monday'],
        0,
        '“next Monday” — kelasi vaqt; qolgan ikkisi odat va o‘tmish.',
      ],
      [
        'Qaysi gapda kelasi zamon rejasi to‘g‘ri?',
        [
          'She is meeting her boss at 10.',
          'She meeting her boss at 10.',
          'She is meet her boss at 10.',
        ],
        0,
        '“is” ham, “-ing” ham kerak: is meeting.',
      ],
    ],
    test: [
      [
        'We ___ to the cinema tonight.',
        ['are going', 'go', 'are go'],
        0,
        'Kelishilgan reja: are + going.',
      ],
      ['What ___ she doing tomorrow?', ['is', 'does', 'has'], 0, '“she” birlik: is she doing.'],
      [
        'I ___ my grandmother on Sunday.',
        ['am visiting', 'visit', 'am visit'],
        0,
        '“on Sunday” + -ing: am visiting.',
      ],
      [
        'They ___ not coming to the meeting.',
        ['are', 'do', 'is'],
        0,
        '“they” ko‘plik: are not coming.',
      ],
      [
        'Qaysi gap aniq kelishilgan rejani aytadi?',
        ['I am flying to Dubai on Monday.', 'I fly sometimes.', 'I flew to Dubai.'],
        0,
        'Aniq kun + -ing = kelishilgan reja.',
      ],
    ],
  },
};

const buildPractice = (
  lessonId: string,
  rows: [string, string[], number, string][],
): PracticeExercise[] =>
  rows.map(([prompt, options, correctAnswer, explanation], index) => ({
    id: `${lessonId}-practice-${index + 1}`,
    type: 'multiple-choice' as const,
    prompt,
    options,
    correctAnswer,
    explanation,
  }));

const buildTest = (lessonId: string, rows: [string, string[], number, string][]): TestQuestion[] =>
  rows.map(([question, options, correctAnswerIndex, explanation], index) => ({
    id: `${lessonId}-test-${index + 1}`,
    question,
    options,
    correctAnswerIndex,
    explanation,
  }));

/**
 * Rewrites the learn, practice and test steps of the five lessons the grammar map marked
 * as missing or partial. Any other lesson is returned untouched.
 */
export function applyGrammarMapLessons(lesson: Lesson): Lesson {
  const content = CONTENT[lesson.id];
  if (!content) return lesson;

  const steps: LessonStep[] = lesson.steps.map((step) => {
    if (step.learnData) {
      return {
        ...step,
        learnData: {
          ...step.learnData,
          explanation: content.explanation,
          keyPoints: content.keyPoints,
          grammarRules: [
            {
              pattern: content.keyPoints[0],
              meaning: content.keyPoints[1],
              usageNotes: content.keyPoints[2],
              examples: content.examples.map(({ sentence, translation }) => ({
                sentence,
                translation,
              })),
            },
          ],
        },
      };
    }

    if (step.practiceData) {
      return {
        ...step,
        practiceData: {
          ...step.practiceData,
          exercises: buildPractice(lesson.id, content.exercises),
        },
      };
    }

    if (step.testData) {
      return {
        ...step,
        testData: {
          ...step.testData,
          questions: buildTest(lesson.id, content.test),
        },
      };
    }

    return step;
  });

  return { ...lesson, steps };
}

/** The five lesson ids this module owns, keyed by the book unit they cover. */
export const GRAMMAR_MAP_LESSON_UNITS: Record<number, string> = {
  22: 'en-a1-u1-passive-continuous-perfect',
  23: 'en-a1-u1-auxiliary-be-have-do',
  24: 'en-a1-u1-regular-irregular-verbs',
  25: 'en-a1-u1-used-to',
  26: 'en-a1-u1-future-arrangements',
};

/** The five lesson ids this module owns, in unit order. */
export const GRAMMAR_MAP_LESSON_IDS = Object.keys(CONTENT);

/** The "why" behind each worked example, for LESSON_REVIEW_2.md. */
export const GRAMMAR_MAP_EXAMPLE_NOTES: Record<string, string[]> = Object.fromEntries(
  Object.entries(CONTENT).map(([id, content]) => [id, content.examples.map((e) => e.note)]),
);
