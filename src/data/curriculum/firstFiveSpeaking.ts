import { SPEAKING_CONTENT_21_60, SPEAKING_QUIZZES_21_60 } from './speakingLessons21To60';
import { NEXT_SPEAKING_CONTENT, NEXT_SPEAKING_QUIZZES } from './nextSpeakingLessons';
import type { Lesson, ListenContent, SpeakingContent, VocabItem } from '../../types/lesson';

type LessonExtension = SpeakingContent & { vocabulary?: VocabItem[]; listening: ListenContent };

const CONTENT: Record<string, LessonExtension> = {
  'en-a1-u1-l1': {
    objective: 'O‘zingizni va yashash joyingizni 4–5 sodda gap bilan tanishtiring.',
    phrases: ['I am…', 'I am from…', 'I am not…'],
    vocabulary: [
      {
        term: 'Hello!',
        meaning: 'Salom!',
        exampleSentence: 'Hello! I am Malika.',
        exampleTranslation: 'Salom! Men Malikaman.',
      },
      {
        term: 'My name is…',
        meaning: 'Mening ismim…',
        exampleSentence: 'My name is Aziza.',
        exampleTranslation: 'Mening ismim Aziza.',
      },
      {
        term: 'student',
        meaning: 'talaba',
        exampleSentence: 'I am a student.',
        exampleTranslation: 'Men talabaman.',
      },
      {
        term: 'teacher',
        meaning: 'o‘qituvchi',
        exampleSentence: 'She is a teacher.',
        exampleTranslation: 'U o‘qituvchi.',
      },
      {
        term: 'ready',
        meaning: 'tayyor',
        exampleSentence: 'We are ready for class.',
        exampleTranslation: 'Biz darsga tayyormiz.',
      },
      {
        term: 'tired',
        meaning: 'charchagan',
        exampleSentence: 'I am not tired today.',
        exampleTranslation: 'Men bugun charchamaganman.',
      },
      {
        term: 'happy',
        meaning: 'xursand',
        exampleSentence: 'I am happy today.',
        exampleTranslation: 'Men bugun xursandman.',
      },
      {
        term: 'at home',
        meaning: 'uyda',
        exampleSentence: 'He is at home.',
        exampleTranslation: 'U uyda.',
      },
      {
        term: 'from Uzbekistan',
        meaning: 'O‘zbekistondan',
        exampleSentence: 'We are from Uzbekistan.',
        exampleTranslation: 'Biz O‘zbekistondanmiz.',
      },
      {
        term: 'friends',
        meaning: 'do‘stlar',
        exampleSentence: 'They are friends.',
        exampleTranslation: 'Ular do‘stlar.',
      },
    ],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Avval eshiting, savollarga javob bering. Keyin matndagi ikki gapni ovoz chiqarib takrorlang.',
      audioText:
        'A: Hello! I am Malika. I am from Samarkand.\nB: Hi, Malika. My name is Tom. I am from London.\nA: I am a student.\nB: I am a teacher. I am happy to be here.',
      transcript:
        'A: Hello! I am Malika. I am from Samarkand.\nB: Hi, Malika. My name is Tom. I am from London.\nA: I am a student.\nB: I am a teacher. I am happy to be here.',
      translation:
        'A: Salom! Men Malikaman. Men Samarqanddanman.\nB: Salom, Malika. Mening ismim Tom. Men Londonlikman.\nA: Men talabaman.\nB: Men o‘qituvchiman. Bu yerda ekanimdan xursandman.',
      exercises: [
        {
          id: 'en-a1-u1-l1-listen-1',
          type: 'multiple-choice',
          prompt: 'Where is Malika from?',
          options: ['Samarkand', 'London', 'Bukhara'],
          correctAnswer: 0,
          explanation: 'Malika: I am from Samarkand.',
        },
        {
          id: 'en-a1-u1-l1-listen-2',
          type: 'multiple-choice',
          prompt: 'What is Tom?',
          options: ['A student', 'A teacher', 'A doctor'],
          correctAnswer: 1,
          explanation: 'Tom: I am a teacher.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-l1-speak-1',
        prompt: 'Please introduce yourself.',
        translation: 'O‘zingizni tanishtiring.',
        sampleAnswer: 'My name is Malika. I am a student. I am from Samarkand.',
        sampleTranslation: 'Mening ismim Malika. Men talabaman. Men Samarqanddanman.',
      },
      {
        id: 'en-a1-u1-l1-speak-2',
        prompt: 'Tell me about a friend.',
        translation: 'Bir do‘stingiz haqida ayting.',
        sampleAnswer: 'My friend is Ali. He is from Tashkent. He is happy today.',
        sampleTranslation: 'Do‘stim Ali. U Toshkentdan. U bugun xursand.',
      },
    ],
    ieltsQuestion: 'Where are you from?',
    ieltsSample: 'I am from Samarkand. It is a city in Uzbekistan.',
    ieltsSampleTranslation: 'Men Samarqanddanman. U O‘zbekistondagi shahar.',
  },
  'en-a1-u1-be-questions': {
    objective: 'Tanishuvda am/is/are bilan savol bering va qisqa javob qaytaring.',
    phrases: ['Are you…?', 'Is he…?', 'Yes, I am.', 'No, I am not.'],
    vocabulary: [
      {
        term: 'Are you…?',
        meaning: 'Siz …misiz?',
        exampleSentence: 'Are you a student?',
        exampleTranslation: 'Siz talabamisiz?',
      },
      {
        term: 'Is she…?',
        meaning: 'U …mi?',
        exampleSentence: 'Is she your teacher?',
        exampleTranslation: 'U sizning o‘qituvchingizmi?',
      },
      {
        term: 'Yes, I am.',
        meaning: 'Ha.',
        exampleSentence: 'Are you ready? Yes, I am.',
        exampleTranslation: 'Tayyormisiz? Ha.',
      },
      {
        term: 'No, I am not.',
        meaning: 'Yo‘q.',
        exampleSentence: 'Are you tired? No, I am not.',
        exampleTranslation: 'Charchadingizmi? Yo‘q.',
      },
      {
        term: 'Where…?',
        meaning: 'Qayerda…? / Qayerdan…?',
        exampleSentence: 'Where are you from?',
        exampleTranslation: 'Siz qayerdansiz?',
      },
      {
        term: 'Who…?',
        meaning: 'Kim…?',
        exampleSentence: 'Who is your teacher?',
        exampleTranslation: 'O‘qituvchingiz kim?',
      },
      {
        term: 'How old…?',
        meaning: 'Necha yoshda…?',
        exampleSentence: 'How old are you?',
        exampleTranslation: 'Yoshingiz nechada?',
      },
      {
        term: 'busy',
        meaning: 'band',
        exampleSentence: 'Are you busy?',
        exampleTranslation: 'Bandmisiz?',
      },
      {
        term: 'your',
        meaning: 'sizning',
        exampleSentence: 'Is this your book?',
        exampleTranslation: 'Bu sizning kitobingizmi?',
      },
      {
        term: 'classmate',
        meaning: 'sinfdosh',
        exampleSentence: 'Is Ali your classmate?',
        exampleTranslation: 'Ali sizning sinfdoshingizmi?',
      },
    ],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Avval eshiting, savollarga javob bering. Keyin matndagi ikki gapni ovoz chiqarib takrorlang.',
      audioText:
        'A: Hello! Are you a student?\nB: Yes, I am.\nA: Is your teacher Anna?\nB: No, she is not. My teacher is Sara.\nA: Are you ready for class?\nB: Yes, I am.',
      transcript:
        'A: Hello! Are you a student?\nB: Yes, I am.\nA: Is your teacher Anna?\nB: No, she is not. My teacher is Sara.\nA: Are you ready for class?\nB: Yes, I am.',
      translation:
        'A: Salom! Siz talabamisiz?\nB: Ha.\nA: O‘qituvchingiz Annami?\nB: Yo‘q. O‘qituvchim Sara.\nA: Darsga tayyormisiz?\nB: Ha.',
      exercises: [
        {
          id: 'en-a1-u1-be-questions-listen-1',
          type: 'multiple-choice',
          prompt: 'Is the speaker a student?',
          options: ['Yes', 'No', 'Not stated'],
          correctAnswer: 0,
          explanation: 'B: Yes, I am.',
        },
        {
          id: 'en-a1-u1-be-questions-listen-2',
          type: 'multiple-choice',
          prompt: 'Who is the teacher?',
          options: ['Anna', 'Sara', 'Malika'],
          correctAnswer: 1,
          explanation: 'My teacher is Sara.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-be-questions-speak-1',
        prompt: 'Are you a student? Give a short answer and one more sentence.',
        translation: 'Talabamisiz? Qisqa javob va yana bir gap ayting.',
        sampleAnswer: 'Yes, I am. I am a student in Samarkand.',
        sampleTranslation: 'Ha. Men Samarqandda talabaman.',
      },
      {
        id: 'en-a1-u1-be-questions-speak-2',
        prompt: 'Ask me two questions with are you.',
        translation: 'Are you bilan ikkita savol bering.',
        sampleAnswer: 'Are you a teacher? Are you from London?',
        sampleTranslation: 'O‘qituvchimisiz? Londonlikmisiz?',
      },
    ],
    ieltsQuestion: 'Do you work or are you a student?',
    ieltsSample: 'I am a student. My university is in Samarkand.',
    ieltsSampleTranslation: 'Men talabaman. Universitetim Samarqandda.',
  },
  'en-a1-u1-present-continuous': {
    objective: 'Hozir o‘zingiz va atrofingizdagi odamlar nima qilayotganini ayting.',
    phrases: ['I am …ing.', 'She is …ing.', 'They are not …ing.'],
    vocabulary: [
      {
        term: 'I am reading.',
        meaning: 'Men kitob o‘qiyapman.',
        exampleSentence: 'I am reading an interesting book.',
        exampleTranslation: 'Men qiziqarli kitob o‘qiyapman.',
      },
      {
        term: 'writing',
        meaning: 'yozayotgan',
        exampleSentence: 'She is writing a message.',
        exampleTranslation: 'U xabar yozyapti.',
      },
      {
        term: 'studying',
        meaning: 'o‘rganayotgan',
        exampleSentence: 'We are studying English.',
        exampleTranslation: 'Biz ingliz tilini o‘rganyapmiz.',
      },
      {
        term: 'working',
        meaning: 'ishlayotgan',
        exampleSentence: 'He is working now.',
        exampleTranslation: 'U hozir ishlayapti.',
      },
      {
        term: 'waiting',
        meaning: 'kutayotgan',
        exampleSentence: 'They are waiting for the bus.',
        exampleTranslation: 'Ular avtobus kutyapti.',
      },
      {
        term: 'cooking',
        meaning: 'ovqat tayyorlayotgan',
        exampleSentence: 'I am cooking dinner.',
        exampleTranslation: 'Men kechki ovqat tayyorlayapman.',
      },
      {
        term: 'listening',
        meaning: 'tinglayotgan',
        exampleSentence: 'She is listening to music.',
        exampleTranslation: 'U musiqa tinglayapti.',
      },
      {
        term: 'talking',
        meaning: 'gaplashayotgan',
        exampleSentence: 'We are talking about school.',
        exampleTranslation: 'Biz maktab haqida gaplashyapmiz.',
      },
      {
        term: 'now',
        meaning: 'hozir',
        exampleSentence: 'I am studying now.',
        exampleTranslation: 'Men hozir o‘qiyapman.',
      },
      {
        term: 'at the moment',
        meaning: 'ayni paytda',
        exampleSentence: 'He is not working at the moment.',
        exampleTranslation: 'U ayni paytda ishlamayapti.',
      },
    ],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Avval eshiting, savollarga javob bering. Keyin matndagi ikki gapni ovoz chiqarib takrorlang.',
      audioText:
        'A: It is six o’clock. I am cooking dinner.\nB: I am studying English at the moment.\nA: Your brother is reading in his room.\nB: Yes. He is not watching TV. He is reading a book.',
      transcript:
        'A: It is six o’clock. I am cooking dinner.\nB: I am studying English at the moment.\nA: Your brother is reading in his room.\nB: Yes. He is not watching TV. He is reading a book.',
      translation:
        'A: Soat olti. Men kechki ovqat tayyorlayapman.\nB: Men ayni paytda ingliz tilini o‘rganyapman.\nA: Akang xonasida o‘qiyapti.\nB: Ha. U televizor ko‘rmayapti. U kitob o‘qiyapti.',
      exercises: [
        {
          id: 'en-a1-u1-present-continuous-listen-1',
          type: 'multiple-choice',
          prompt: 'What is speaker A doing?',
          options: ['Cooking', 'Reading', 'Studying'],
          correctAnswer: 0,
          explanation: 'A: I am cooking dinner.',
        },
        {
          id: 'en-a1-u1-present-continuous-listen-2',
          type: 'multiple-choice',
          prompt: 'What is the brother doing?',
          options: ['Watching TV', 'Reading a book', 'Cooking'],
          correctAnswer: 1,
          explanation: 'He is reading a book.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-present-continuous-speak-1',
        prompt: 'What are you doing now?',
        translation: 'Hozir nima qilyapsiz?',
        sampleAnswer: 'I am studying English. I am practising speaking.',
        sampleTranslation: 'Men ingliz tilini o‘rganyapman. Gapirishni mashq qilyapman.',
      },
      {
        id: 'en-a1-u1-present-continuous-speak-2',
        prompt: 'Imagine your family at home. What are they doing?',
        translation: 'Oilangizni uyda tasavvur qiling. Ular nima qilyapti?',
        sampleAnswer: 'My sister is reading. My father is cooking. They are not watching TV.',
        sampleTranslation:
          'Singlim o‘qiyapti. Otam ovqat tayyorlayapti. Ular televizor ko‘rmayapti.',
      },
    ],
    ieltsQuestion: 'What are you studying at the moment?',
    ieltsSample: 'I am studying English at the moment. I am practising speaking every day.',
    ieltsSampleTranslation:
      'Hozir ingliz tilini o‘rganyapman. Har kuni gapirishni mashq qilyapman.',
  },
  'en-a1-u1-present-continuous-questions': {
    objective: 'Hozirgi faoliyat haqida savol bering va suhbatni davom ettiring.',
    phrases: ['What are you doing?', 'Are you …ing?', 'Where is she …ing?'],
    vocabulary: [
      {
        term: 'What are you doing?',
        meaning: 'Nima qilyapsiz?',
        exampleSentence: 'Hi, what are you doing?',
        exampleTranslation: 'Salom, nima qilyapsiz?',
      },
      {
        term: 'Are you studying?',
        meaning: 'O‘qiyapsizmi?',
        exampleSentence: 'Are you studying now?',
        exampleTranslation: 'Hozir o‘qiyapsizmi?',
      },
      {
        term: 'Is she working?',
        meaning: 'U ishlayaptimi?',
        exampleSentence: 'Is she working at home?',
        exampleTranslation: 'U uyda ishlayaptimi?',
      },
      {
        term: 'Who is speaking?',
        meaning: 'Kim gapiryapti?',
        exampleSentence: 'Hello, who is speaking?',
        exampleTranslation: 'Salom, kim gapiryapti?',
      },
      {
        term: 'Where are you going?',
        meaning: 'Qayerga ketyapsiz?',
        exampleSentence: 'Where are you going now?',
        exampleTranslation: 'Hozir qayerga ketyapsiz?',
      },
      {
        term: 'Why…?',
        meaning: 'Nega…?',
        exampleSentence: 'Why are you waiting?',
        exampleTranslation: 'Nega kutyapsiz?',
      },
      {
        term: 'watching',
        meaning: 'tomosha qilayotgan',
        exampleSentence: 'Are they watching a film?',
        exampleTranslation: 'Ular film tomosha qilyaptimi?',
      },
      {
        term: 'playing',
        meaning: 'o‘ynayotgan',
        exampleSentence: 'Is he playing football?',
        exampleTranslation: 'U futbol o‘ynayaptimi?',
      },
      {
        term: 'going',
        meaning: 'ketayotgan',
        exampleSentence: 'Are you going home?',
        exampleTranslation: 'Uyga ketyapsizmi?',
      },
      {
        term: 'calling',
        meaning: 'qo‘ng‘iroq qilayotgan',
        exampleSentence: 'Who are you calling?',
        exampleTranslation: 'Kimga qo‘ng‘iroq qilyapsiz?',
      },
    ],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Avval eshiting, savollarga javob bering. Keyin matndagi ikki gapni ovoz chiqarib takrorlang.',
      audioText:
        'A: Hi, Ali. What are you doing?\nB: I am waiting for my sister.\nA: Is she studying?\nB: No, she is buying a book.\nA: Are you going home together?\nB: Yes, we are.',
      transcript:
        'A: Hi, Ali. What are you doing?\nB: I am waiting for my sister.\nA: Is she studying?\nB: No, she is buying a book.\nA: Are you going home together?\nB: Yes, we are.',
      translation:
        'A: Salom, Ali. Nima qilyapsan?\nB: Singlimni kutyapman.\nA: U o‘qiyaptimi?\nB: Yo‘q, u kitob sotib olyapti.\nA: Birga uyga ketyapsizlarmi?\nB: Ha.',
      exercises: [
        {
          id: 'en-a1-u1-present-continuous-questions-listen-1',
          type: 'multiple-choice',
          prompt: 'Who is Ali waiting for?',
          options: ['His teacher', 'His sister', 'His father'],
          correctAnswer: 1,
          explanation: 'I am waiting for my sister.',
        },
        {
          id: 'en-a1-u1-present-continuous-questions-listen-2',
          type: 'multiple-choice',
          prompt: 'Is his sister studying?',
          options: ['Yes', 'No', 'Not stated'],
          correctAnswer: 1,
          explanation: 'No, she is buying a book.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-present-continuous-questions-speak-1',
        prompt: 'Ask me what I am doing and where I am going.',
        translation: 'Mendan nima qilayotganim va qayerga ketayotganimni so‘rang.',
        sampleAnswer: 'What are you doing? Where are you going?',
        sampleTranslation: 'Nima qilyapsiz? Qayerga ketyapsiz?',
      },
      {
        id: 'en-a1-u1-present-continuous-questions-speak-2',
        prompt: 'Are you learning anything new at the moment?',
        translation: 'Hozir yangi biror narsa o‘rganyapsizmi?',
        sampleAnswer: 'Yes, I am. I am learning English.',
        sampleTranslation: 'Ha. Men ingliz tilini o‘rganyapman.',
      },
    ],
    ieltsQuestion: 'Are you learning anything new at the moment?',
    ieltsSample: 'Yes, I am learning English. I am practising with short conversations.',
    ieltsSampleTranslation:
      'Ha, men ingliz tilini o‘rganyapman. Qisqa suhbatlar orqali mashq qilyapman.',
  },
  'en-a1-u2-l3': {
    objective: 'Kun tartibingizni ayting va odatingizga bitta sabab keltiring.',
    phrases: ['I usually…', 'She …s every day.', 'I … because…'],
    vocabulary: [
      {
        term: 'get up',
        meaning: 'uyqudan turmoq',
        exampleSentence: 'I get up at seven.',
        exampleTranslation: 'Men soat yettida turaman.',
      },
      {
        term: 'have breakfast',
        meaning: 'nonushta qilmoq',
        exampleSentence: 'She has breakfast at eight.',
        exampleTranslation: 'U soat sakkizda nonushta qiladi.',
      },
      {
        term: 'go to work',
        meaning: 'ishga bormoq',
        exampleSentence: 'I go to work by bus.',
        exampleTranslation: 'Men ishga avtobusda boraman.',
      },
      {
        term: 'study',
        meaning: 'o‘rganmoq / o‘qimoq',
        exampleSentence: 'He studies English every day.',
        exampleTranslation: 'U har kuni ingliz tilini o‘rganadi.',
      },
      {
        term: 'live',
        meaning: 'yashamoq',
        exampleSentence: 'We live in Samarkand.',
        exampleTranslation: 'Biz Samarqandda yashaymiz.',
      },
      {
        term: 'speak',
        meaning: 'gapirmoq',
        exampleSentence: 'She speaks Uzbek and English.',
        exampleTranslation: 'U o‘zbekcha va inglizcha gapiradi.',
      },
      {
        term: 'usually',
        meaning: 'odatda',
        exampleSentence: 'I usually walk to class.',
        exampleTranslation: 'Men odatda darsga piyoda boraman.',
      },
      {
        term: 'every day',
        meaning: 'har kuni',
        exampleSentence: 'They read every day.',
        exampleTranslation: 'Ular har kuni o‘qiydi.',
      },
      {
        term: 'in the evening',
        meaning: 'kechqurun',
        exampleSentence: 'I study in the evening.',
        exampleTranslation: 'Men kechqurun o‘qiyman.',
      },
      {
        term: 'because',
        meaning: 'chunki / …gani uchun',
        exampleSentence: 'I walk because I like fresh air.',
        exampleTranslation: 'Toza havoni yoqtirganim uchun piyoda yuraman.',
      },
    ],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Avval eshiting, savollarga javob bering. Keyin matndagi ikki gapni ovoz chiqarib takrorlang.',
      audioText:
        'A: I get up at seven and have breakfast at eight.\nB: I get up at six. I walk to work because I like fresh air.\nA: My sister studies English every evening.\nB: I study English every day too.',
      transcript:
        'A: I get up at seven and have breakfast at eight.\nB: I get up at six. I walk to work because I like fresh air.\nA: My sister studies English every evening.\nB: I study English every day too.',
      translation:
        'A: Men soat yettida turaman va sakkizda nonushta qilaman.\nB: Men soat oltida turaman. Toza havoni yoqtirganim uchun ishga piyoda boraman.\nA: Singlim har oqshom ingliz tilini o‘rganadi.\nB: Men ham har kuni ingliz tilini o‘rganaman.',
      exercises: [
        {
          id: 'en-a1-u2-l3-listen-1',
          type: 'multiple-choice',
          prompt: 'When does speaker A get up?',
          options: ['At six', 'At seven', 'At eight'],
          correctAnswer: 1,
          explanation: 'A: I get up at seven.',
        },
        {
          id: 'en-a1-u2-l3-listen-2',
          type: 'multiple-choice',
          prompt: 'Why does speaker B walk to work?',
          options: ['To save money', 'Because of traffic', 'To enjoy fresh air'],
          correctAnswer: 2,
          explanation: 'I walk to work because I like fresh air.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u2-l3-speak-1',
        prompt: 'Tell me about your morning.',
        translation: 'Ertalabki kun tartibingizni ayting.',
        sampleAnswer: 'I get up at seven. I have breakfast and go to class.',
        sampleTranslation: 'Men soat yettida turaman. Nonushta qilaman va darsga boraman.',
      },
      {
        id: 'en-a1-u2-l3-speak-2',
        prompt: 'What do you do every day to learn English? Why?',
        translation: 'Ingliz tilini o‘rganish uchun har kuni nima qilasiz? Nega?',
        sampleAnswer: 'I read and speak English every day because I want to study abroad.',
        sampleTranslation:
          'Chet elda o‘qishni istaganim uchun har kuni inglizcha o‘qiyman va gapiraman.',
      },
    ],
    ieltsQuestion: 'What do you usually do in the evening?',
    ieltsSample: 'I usually study English in the evening because I want to improve my speaking.',
    ieltsSampleTranslation:
      'Gapirishimni yaxshilashni istaganim uchun kechqurun odatda ingliz tilini o‘rganaman.',
  },
};

const QUESTIONS: Record<string, [string, string[], number, string][]> = {
  'en-a1-u1-l1': [
    ['I ___ a student.', ['am', 'is', 'are'], 0, 'I bilan am ishlatiladi.'],
    ['She ___ from Bukhara.', ['am', 'are', 'is'], 2, 'She bilan is ishlatiladi.'],
    ['They ___ ready.', ['is', 'are', 'am'], 1, 'They bilan are ishlatiladi.'],
    [
      'Choose the negative sentence.',
      ['I am not tired.', 'I not am tired.', 'I am tired not.'],
      0,
      'Not am dan keyin keladi.',
    ],
    ['We ___ at home.', ['am', 'is', 'are'], 2, 'We bilan are ishlatiladi.'],
  ],
  'en-a1-u1-be-questions': [
    ['___ you a teacher?', ['Is', 'Are', 'Am'], 1, 'You bilan Are you…? deb so‘raladi.'],
    ['___ she at home?', ['Is', 'Am', 'Are'], 0, 'She bilan Is she…? deb so‘raladi.'],
    [
      'Are they ready? — Yes, ___.',
      ['are they', 'they is', 'they are'],
      2,
      'Qisqa javobda ega fe’ldan oldin keladi.',
    ],
    [
      'Choose the correct question.',
      ['You are tired?', 'Are you tired?', 'Am you tired?'],
      1,
      'Savolda are egadan oldin keladi.',
    ],
    [
      'Is he a student? — No, ___.',
      ['he isn’t', 'he not', 'he aren’t'],
      0,
      'He bilan inkor qisqa javob he isn’t bo‘ladi.',
    ],
  ],
  'en-a1-u1-present-continuous': [
    ['I ___ reading now.', ['is', 'am', 'are'], 1, 'I bilan am ishlatiladi.'],
    ['She is ___ dinner now.', ['cooks', 'cook', 'cooking'], 2, 'Is dan keyin -ing shakli keladi.'],
    ['They ___ listening to music.', ['are', 'am', 'is'], 0, 'They bilan are ishlatiladi.'],
    [
      'Choose the negative sentence.',
      ['He not working.', 'He is not working.', 'He is work not.'],
      1,
      'Inkor shakli is not working.',
    ],
    [
      'We are ___ for the bus.',
      ['wait', 'waits', 'waiting'],
      2,
      'Davomli zamonda -ing shakli ishlatiladi.',
    ],
  ],
  'en-a1-u1-present-continuous-questions': [
    ['What ___ you doing?', ['are', 'is', 'am'], 0, 'You bilan are ishlatiladi.'],
    ['___ she reading?', ['Am', 'Is', 'Are'], 1, 'She bilan is ishlatiladi.'],
    [
      'Are they working? — Yes, ___.',
      ['they do', 'they is', 'they are'],
      2,
      'Qisqa javob they are.',
    ],
    [
      'Choose the correct question.',
      ['Where are you going?', 'Where you are going?', 'Where are going you?'],
      0,
      'Savol tartibi where + are + you + going.',
    ],
    ['Who is he ___?', ['call', 'calling', 'calls'], 1, 'Is dan keyin -ing shakli keladi.'],
  ],
  'en-a1-u2-l3': [
    ['He ___ English every day.', ['study', 'studies', 'studying'], 1, 'He bilan study → studies.'],
    [
      'I ___ at seven every morning.',
      ['get up', 'gets up', 'getting up'],
      0,
      'I bilan fe’lning asosiy shakli keladi.',
    ],
    ['She ___ breakfast at eight.', ['have', 'having', 'has'], 2, 'She bilan have → has.'],
    ['We ___ in Samarkand.', ['lives', 'live', 'living'], 1, 'We bilan live ishlatiladi.'],
    [
      'Ali ___ to work by bus.',
      ['go', 'going', 'goes'],
      2,
      'Ali uchinchi shaxs birlik, go → goes.',
    ],
  ],
};

export function applyFirstFiveSpeaking(lesson: Lesson): Lesson {
  const extension: LessonExtension | undefined =
    CONTENT[lesson.id] ?? NEXT_SPEAKING_CONTENT[lesson.id] ?? SPEAKING_CONTENT_21_60[lesson.id];
  if (!extension) return lesson;
  const { vocabulary, listening, ...speakingData } = extension;
  const steps = lesson.steps
    .filter((step) => step.type !== 'listen' && step.type !== 'speak')
    .map((step) =>
      step.learnData
        ? {
            ...step,
            learnData: {
              ...step.learnData,
              vocabulary:
                (step.learnData.vocabulary?.length ?? 0) >= 8
                  ? step.learnData.vocabulary
                  : (vocabulary ?? step.learnData.vocabulary),
            },
          }
        : { ...step },
    );
  const quiz =
    QUESTIONS[lesson.id] ?? NEXT_SPEAKING_QUIZZES[lesson.id] ?? SPEAKING_QUIZZES_21_60[lesson.id];
  for (const step of steps) {
    if (step.practiceData) {
      step.practiceData = {
        ...step.practiceData,
        exercises: quiz.slice(0, 3).map(([prompt, options, correctAnswer, explanation], index) => ({
          id: lesson.id + '-pilot-practice-' + index,
          type: 'multiple-choice' as const,
          prompt,
          options,
          correctAnswer,
          explanation,
        })),
      };
    }
    if (step.testData) {
      step.testData = {
        ...step.testData,
        questions: quiz.map(([question, options, correctAnswerIndex, explanation], index) => ({
          id: lesson.id + '-pilot-test-' + index,
          question,
          options,
          correctAnswerIndex,
          explanation,
        })),
      };
    }
  }
  const practiceIndex = steps.findIndex((step) => step.type === 'practice');
  steps.splice(practiceIndex >= 0 ? practiceIndex : 1, 0, {
    id: lesson.id + '-s-listen',
    title: 'Tinglash va takrorlash',
    type: 'listen',
    estimatedMinutes: 5,
    listenData: listening,
  });
  const testIndex = steps.findIndex((step) => step.type === 'test');
  steps.splice(testIndex >= 0 ? testIndex : steps.length, 0, {
    id: lesson.id + '-s-speak',
    title: 'Speaking va IELTS tayyorlovi',
    type: 'speak',
    estimatedMinutes: 8,
    speakingData,
  });
  return { ...lesson, estimatedDurationMinutes: 30, steps };
}
