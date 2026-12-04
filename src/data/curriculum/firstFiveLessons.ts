/**
 * TASKS_NEXT.md N3 — the first five A1 units, rewritten so each lesson teaches one
 * grammar point properly: a plain Uzbek explanation, five worked examples, and ten
 * exercises with an answer and a reason for each.
 *
 * Everything here is written fresh for this app. No book text, examples or exercises
 * are copied: the Murphy unit number is only used to name the grammar point.
 *
 * `applyFirstFiveLessons` replaces the learn/practice/test content of the five lessons
 * in place. Ids stay exactly as they were, so saved progress still resolves.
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
}

const CONTENT: Record<string, LessonContent> = {
  'en-a1-u1-l1': {
    explanation:
      '“To be” fe’li o‘zbekchada “bo‘lmoq” ma’nosini beradi, lekin hozirgi zamonda aytilmaydi: biz “Men talaba” deymiz, ingliz tilida esa “Men talabaman” deb aytish uchun bu fe’lni qo‘shish shart. Qaysi shaklni tanlash egaga bog‘liq: I bilan am, he/she/it bilan is, you/we/they bilan are. Gapni inkor qilish uchun fe’ldan keyin not qo‘yiladi, qisqartirilgan shakllari ham bor: I’m, he’s, isn’t.',
    keyPoints: [
      'I → am, he/she/it → is, you/we/they → are.',
      'Inkor: fe’ldan keyin not (is not = isn’t, are not = aren’t).',
      'O‘zbek tilidan farqli, bu fe’lni tushirib qoldirib bo‘lmaydi.',
    ],
    examples: [
      {
        sentence: 'I am a student.',
        translation: 'Men talabaman.',
        note: 'I bilan faqat am keladi.',
      },
      {
        sentence: 'She is from Bukhara.',
        translation: 'U Buxorodan.',
        note: 'she uchinchi shaxs birlik, shuning uchun is.',
      },
      {
        sentence: 'They are ready.',
        translation: 'Ular tayyor.',
        note: 'they ko‘plik, shuning uchun are.',
      },
      {
        sentence: 'We are not late.',
        translation: 'Biz kech qolganimiz yo‘q.',
        note: 'Inkor uchun are dan keyin not.',
      },
      {
        sentence: 'He isn’t at home.',
        translation: 'U uyda emas.',
        note: 'is not ning qisqa shakli isn’t.',
      },
    ],
    exercises: [
      ['I ___ a student.', ['am', 'is', 'are'], 0, 'I olmoshi doim am bilan keladi.'],
      [
        'She ___ from Bukhara.',
        ['am', 'are', 'is'],
        2,
        'she — uchinchi shaxs birlik, shuning uchun is.',
      ],
      ['They ___ ready.', ['is', 'are', 'am'], 1, 'they ko‘plik olmoshi, are ishlatiladi.'],
      ['We ___ at home.', ['am', 'is', 'are'], 2, 'we ko‘plik, shuning uchun are.'],
      ['He ___ a teacher.', ['am', 'is', 'are'], 1, 'he birlik uchinchi shaxs, is to‘g‘ri.'],
      [
        'I ___ not tired.',
        ['is', 'am', 'are'],
        1,
        'Inkor shaklida ham ega shaklni belgilaydi: I am not.',
      ],
      ['She ___ not here today.', ['are', 'am', 'is'], 2, 'she bilan is, keyin not: is not.'],
      [
        'Qaysi gap inkor?',
        ['I am not ready.', 'I not am ready.', 'I am ready not.'],
        0,
        'Ingliz tilida not fe’ldan keyin turadi, undan oldin emas.',
      ],
      [
        'Qaysi gap to‘g‘ri qurilgan?',
        ['They is happy.', 'They are happy.', 'They am happy.'],
        1,
        'they bilan are kelishi kerak, is va am mos emas.',
      ],
      [
        '“Biz talabalar” gapining inglizchasi qaysi?',
        ['We is students.', 'We am students.', 'We are students.'],
        2,
        'we ko‘plik ega, shuning uchun are.',
      ],
    ],
  },

  'en-a1-u1-be-questions': {
    explanation:
      '“To be” fe’lidan savol yasash uchun gapdagi so‘z tartibini o‘zgartirish kifoya: fe’l egadan oldinga o‘tadi. “You are ready” — darak gap, “Are you ready?” — savol. Javob qisqa bo‘ladi va ega bilan fe’lni takrorlaydi: “Yes, I am”, “No, she isn’t”. O‘zbekchada savol ohang bilan ham beriladi, ingliz tilida esa so‘z tartibi majburiy o‘zgaradi.',
    keyPoints: [
      'Savol: am/is/are + ega + qolgan gap.',
      'Qisqa javob: Yes + ega + fe’l, yoki No + ega + fe’l + not.',
      'So‘roq so‘zi bo‘lsa, u eng boshida turadi: Where are you from?',
    ],
    examples: [
      {
        sentence: 'Are you a teacher?',
        translation: 'Siz o‘qituvchimisiz?',
        note: 'are egadan oldinga o‘tdi.',
      },
      {
        sentence: 'Is she at home?',
        translation: 'U uydami?',
        note: 'she birlik, shuning uchun is.',
      },
      {
        sentence: 'Are they ready? — Yes, they are.',
        translation: 'Ular tayyormi? — Ha.',
        note: 'Qisqa javobda ega va fe’l takrorlanadi.',
      },
      {
        sentence: 'Is he a student? — No, he isn’t.',
        translation: 'U talabami? — Yo‘q.',
        note: 'Inkor qisqa javobda isn’t.',
      },
      {
        sentence: 'Where are you from?',
        translation: 'Siz qayerdansiz?',
        note: 'So‘roq so‘zi boshida, keyin fe’l va ega.',
      },
    ],
    exercises: [
      [
        '___ you a teacher?',
        ['Is', 'Are', 'Am'],
        1,
        'you bilan are, savolda ham are oldinga o‘tadi.',
      ],
      ['___ she at home?', ['Is', 'Am', 'Are'], 0, 'she birlik, shuning uchun Is she…?'],
      ['___ they ready?', ['Is', 'Am', 'Are'], 2, 'they ko‘plik, Are they…? to‘g‘ri.'],
      [
        'Are you tired? — Yes, ___.',
        ['I am', 'I is', 'am I'],
        0,
        'Qisqa javobda ega fe’ldan oldin: Yes, I am.',
      ],
      [
        'Is he a student? — No, ___.',
        ['he not', 'he isn’t', 'he aren’t'],
        1,
        'he bilan is → isn’t.',
      ],
      [
        'Qaysi savol to‘g‘ri?',
        ['You are tired?', 'Are you tired?', 'Am you tired?'],
        1,
        'Savolda fe’l egadan oldin turadi: Are you…?',
      ],
      [
        'So‘roq so‘zi bilan qaysi savol to‘g‘ri?',
        ['Where you are from?', 'Where are you from?', 'Where from you are?'],
        1,
        'So‘roq so‘zidan keyin fe’l, keyin ega keladi.',
      ],
      ['___ your name Malika?', ['Is', 'Are', 'Am'], 0, 'name birlik ot, shuning uchun is.'],
      [
        'Are they from London? — No, ___.',
        ['they not', 'they aren’t', 'they isn’t'],
        1,
        'they bilan are → aren’t.',
      ],
      ['___ I late?', ['Is', 'Are', 'Am'], 2, 'I bilan faqat am, savolda ham Am I…?'],
    ],
  },

  'en-a1-u1-present-continuous': {
    explanation:
      'Present Continuous hozir, ayni damda bo‘layotgan ishni aytadi. Shakli ikki qismdan iborat: to‘g‘ri “to be” shakli (am/is/are) va fe’lning -ing qo‘shimchali shakli. “I am reading” — “Men hozir o‘qiyapman”. O‘zbekchada “-yap” qo‘shimchasi shu ma’noni beradi. Har kuni takrorlanadigan odat uchun bu zamon ishlatilmaydi, u Present Simple uchun.',
    keyPoints: [
      'Shakl: ega + am/is/are + fe’l + -ing.',
      'Inkor: am/is/are dan keyin not, -ing shakli o‘zgarmaydi.',
      'Ayni damda bo‘layotgan ish uchun ishlatiladi: now, at the moment.',
    ],
    examples: [
      {
        sentence: 'I am reading now.',
        translation: 'Men hozir o‘qiyapman.',
        note: 'I bilan am, fe’l -ing shaklida.',
      },
      {
        sentence: 'She is cooking dinner.',
        translation: 'U kechki ovqat pishiryapti.',
        note: 'she bilan is, cook → cooking.',
      },
      {
        sentence: 'They are listening to music.',
        translation: 'Ular musiqa tinglashyapti.',
        note: 'they bilan are.',
      },
      {
        sentence: 'He is not working today.',
        translation: 'U bugun ishlamayapti.',
        note: 'Inkor is dan keyin not.',
      },
      {
        sentence: 'We are waiting for the bus.',
        translation: 'Biz avtobus kutyapmiz.',
        note: 'wait → waiting, oxirgi e o‘zgarmaydi.',
      },
    ],
    exercises: [
      ['I ___ reading now.', ['is', 'am', 'are'], 1, 'I bilan am ishlatiladi.'],
      [
        'She is ___ dinner now.',
        ['cooks', 'cook', 'cooking'],
        2,
        'is dan keyin fe’l -ing shaklida keladi.',
      ],
      ['They ___ listening to music.', ['are', 'am', 'is'], 0, 'they ko‘plik, are to‘g‘ri.'],
      [
        'We are ___ for the bus.',
        ['wait', 'waits', 'waiting'],
        2,
        'Davomli zamonda -ing shakli majburiy.',
      ],
      ['He ___ working today.', ['is', 'are', 'am'], 0, 'he birlik, shuning uchun is.'],
      [
        'Qaysi gap inkor?',
        ['He not working.', 'He is not working.', 'He is work not.'],
        1,
        'Inkor to‘liq shaklda: is + not + working.',
      ],
      [
        'The children ___ playing outside.',
        ['is', 'am', 'are'],
        2,
        'children ko‘plik, are ishlatiladi.',
      ],
      ['I am ___ a letter.', ['write', 'writing', 'writes'], 1, 'am dan keyin -ing: writing.'],
      ['She ___ not sleeping.', ['are', 'am', 'is'], 2, 'she bilan is, keyin not.'],
      [
        'Qaysi gap hozir bo‘layotgan ishni aytadi?',
        ['I read every day.', 'I am reading now.', 'I read yesterday.'],
        1,
        '“now” va -ing shakli ayni damdagi ishni bildiradi.',
      ],
    ],
  },

  'en-a1-u1-present-continuous-questions': {
    explanation:
      'Present Continuous da savol yasash uchun am/is/are egadan oldinga o‘tadi, -ing shakli esa egadan keyin qoladi. “You are working” → “Are you working?”. So‘roq so‘zi bo‘lsa, u eng boshida turadi: “What are you doing?”. Qisqa javob faqat ega va fe’lni takrorlaydi: “Yes, I am”, “No, she isn’t”.',
    keyPoints: [
      'Savol: am/is/are + ega + fe’l + -ing.',
      'So‘roq so‘zi boshida: What / Where / Who + fe’l + ega + -ing.',
      'Qisqa javobda -ing shakli takrorlanmaydi.',
    ],
    examples: [
      {
        sentence: 'Are you working now?',
        translation: 'Siz hozir ishlayapsizmi?',
        note: 'are egadan oldinga o‘tdi.',
      },
      {
        sentence: 'Is she reading?',
        translation: 'U o‘qiyaptimi?',
        note: 'she birlik, shuning uchun is.',
      },
      {
        sentence: 'What are you doing?',
        translation: 'Nima qilyapsiz?',
        note: 'So‘roq so‘zi + are + ega + -ing.',
      },
      {
        sentence: 'Where is he going?',
        translation: 'U qayerga ketyapti?',
        note: 'where boshida, keyin is va ega.',
      },
      {
        sentence: 'Are they working? — Yes, they are.',
        translation: 'Ular ishlashyaptimi? — Ha.',
        note: 'Qisqa javobda faqat ega va fe’l.',
      },
    ],
    exercises: [
      ['What ___ you doing?', ['are', 'is', 'am'], 0, 'you bilan are ishlatiladi.'],
      ['___ she reading?', ['Am', 'Is', 'Are'], 1, 'she birlik, Is she…? to‘g‘ri.'],
      ['___ they working now?', ['Is', 'Am', 'Are'], 2, 'they ko‘plik, Are they…?'],
      [
        'Are they working? — Yes, ___.',
        ['they do', 'they is', 'they are'],
        2,
        'Qisqa javobda ega va fe’l: they are.',
      ],
      ['Who is he ___?', ['call', 'calling', 'calls'], 1, 'is dan keyin -ing shakli keladi.'],
      [
        'Qaysi savol to‘g‘ri?',
        ['Where are you going?', 'Where you are going?', 'Where are going you?'],
        0,
        'Tartib: so‘roq so‘zi + are + ega + -ing.',
      ],
      [
        'she bilan qaysi savol to‘g‘ri?',
        ['What she is doing?', 'What is she doing?', 'What doing she is?'],
        1,
        'she birlik, shuning uchun is egadan oldin turadi.',
      ],
      [
        'Is he sleeping? — No, ___.',
        ['he not', 'he isn’t', 'he aren’t'],
        1,
        'he bilan is → isn’t.',
      ],
      [
        '___ I sitting in the right place?',
        ['Is', 'Are', 'Am'],
        2,
        'I bilan faqat am ishlatiladi.',
      ],
      ['Why ___ the baby crying?', ['is', 'are', 'am'], 0, 'baby birlik ot, shuning uchun is.'],
    ],
  },

  'en-a1-u2-l3': {
    explanation:
      'Present Simple har kuni takrorlanadigan odat, doimiy holat va umuman to‘g‘ri bo‘lgan fikr uchun ishlatiladi. Eng muhim qoida: ega he, she, it bo‘lsa, fe’lga -s qo‘shiladi (work → works). I, you, we, they bilan fe’l o‘z holicha qoladi. Inkor va savolda do/does yordamchi fe’li ishlatiladi va asosiy fe’l -s siz qoladi.',
    keyPoints: [
      'he/she/it → fe’l + -s (go → goes, study → studies).',
      'I/you/we/they → fe’l asosiy shaklda.',
      'Inkor va savolda does ishlatilsa, asosiy fe’l -s olmaydi.',
    ],
    examples: [
      {
        sentence: 'He studies English every day.',
        translation: 'U har kuni ingliz tili o‘qiydi.',
        note: 'he → study + -es.',
      },
      {
        sentence: 'I get up at seven.',
        translation: 'Men yettida turaman.',
        note: 'I bilan fe’l o‘zgarmaydi.',
      },
      {
        sentence: 'She has breakfast at eight.',
        translation: 'U sakkizda nonushta qiladi.',
        note: 'have ning uchinchi shaxs shakli has.',
      },
      {
        sentence: 'We live in Samarkand.',
        translation: 'Biz Samarqandda yashaymiz.',
        note: 'we ko‘plik, live o‘z holicha.',
      },
      {
        sentence: 'Ali goes to work by bus.',
        translation: 'Ali ishga avtobusda boradi.',
        note: 'go → goes, oxiriga -es qo‘shiladi.',
      },
    ],
    exercises: [
      [
        'He ___ English every day.',
        ['study', 'studies', 'studying'],
        1,
        'he bilan study → studies.',
      ],
      [
        'I ___ at seven every morning.',
        ['get up', 'gets up', 'getting up'],
        0,
        'I bilan fe’l asosiy shaklda qoladi.',
      ],
      ['She ___ breakfast at eight.', ['have', 'having', 'has'], 2, 'she bilan have → has.'],
      ['We ___ in Samarkand.', ['lives', 'live', 'living'], 1, 'we ko‘plik, live to‘g‘ri.'],
      [
        'Ali ___ to work by bus.',
        ['go', 'going', 'goes'],
        2,
        'Ali uchinchi shaxs birlik, go → goes.',
      ],
      [
        'My brother ___ football on Sundays.',
        ['play', 'plays', 'playing'],
        1,
        'brother birlik, play → plays.',
      ],
      [
        'They ___ TV in the evening.',
        ['watches', 'watch', 'watching'],
        1,
        'they ko‘plik, -s qo‘shilmaydi.',
      ],
      [
        'It ___ a lot in winter here.',
        ['rain', 'rains', 'raining'],
        1,
        'it uchinchi shaxs birlik, rain → rains.',
      ],
      [
        'Qaysi gap to‘g‘ri?',
        ['She go to school.', 'She goes to school.', 'She going to school.'],
        1,
        'she bilan go → goes bo‘ladi.',
      ],
      [
        'I bilan qaysi gap to‘g‘ri?',
        ['I drinks coffee.', 'I drink coffee.', 'I drinking coffee.'],
        1,
        'I bilan fe’l -s olmaydi: I drink.',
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
  rows.slice(0, 5).map(([question, options, correctAnswerIndex, explanation], index) => ({
    id: `${lessonId}-test-${index + 1}`,
    question,
    options,
    correctAnswerIndex,
    explanation,
  }));

/**
 * Rewrites the learn, practice and test steps of the first five A1 lessons.
 * Any other lesson is returned untouched.
 */
export function applyFirstFiveLessons(lesson: Lesson): Lesson {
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
          questions: buildTest(lesson.id, content.exercises),
        },
      };
    }

    return step;
  });

  return { ...lesson, steps };
}

/** The five lesson ids this module owns, in curriculum order. */
export const FIRST_FIVE_LESSON_IDS = Object.keys(CONTENT);
