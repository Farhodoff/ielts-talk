import type { ListenContent, SpeakingContent } from '../../types/lesson';

export const NEXT_SPEAKING_CONTENT: Record<string, SpeakingContent & { listening: ListenContent }> =
  {
    'en-a1-u2-l4': {
      objective: 'O‘zingiz va oilangiz yoqtirmaydigan yoki qilmaydigan ishlarni ayting.',
      phrases: ['I don’t…', 'She doesn’t…', 'I don’t … because…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: I don’t drink coffee in the evening.\nB: I don’t either. My sister doesn’t like coffee at all.\nA: My brother doesn’t eat breakfast at home.\nB: I don’t skip breakfast because I get hungry.',
        transcript:
          'A: I don’t drink coffee in the evening.\nB: I don’t either. My sister doesn’t like coffee at all.\nA: My brother doesn’t eat breakfast at home.\nB: I don’t skip breakfast because I get hungry.',
        translation:
          'A: Men kechqurun kofe ichmayman.\nB: Men ham. Singlim kofeni umuman yoqtirmaydi.\nA: Akam uyda nonushta qilmaydi.\nB: Men nonushtani o‘tkazib yubormayman, chunki qornim ochadi.',
        exercises: [
          {
            id: 'en-a1-u2-l4-listen-1',
            type: 'multiple-choice',
            prompt: 'When does speaker A avoid coffee?',
            options: ['In the morning', 'In the evening', 'At lunch'],
            correctAnswer: 1,
            explanation: 'A: I don’t drink coffee in the evening.',
          },
          {
            id: 'en-a1-u2-l4-listen-2',
            type: 'multiple-choice',
            prompt: 'Who does not like coffee at all?',
            options: ['Speaker B’s sister', 'Speaker A’s brother', 'Speaker A'],
            correctAnswer: 0,
            explanation: 'My sister doesn’t like coffee at all.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u2-l4-speak-1',
          prompt: 'Tell me two things you don’t do in the evening.',
          translation: 'Kechqurun qilmaydigan ikkita ishingizni ayting.',
          sampleAnswer: 'I don’t drink coffee. I don’t work late.',
          sampleTranslation: 'Men kofe ichmayman. Men kechgacha ishlamayman.',
        },
        {
          id: 'en-a1-u2-l4-speak-2',
          prompt: 'What doesn’t a friend or family member like?',
          translation: 'Do‘stingiz yoki oila a’zongiz nimani yoqtirmaydi?',
          sampleAnswer: 'My sister doesn’t like coffee. She doesn’t drink it.',
          sampleTranslation: 'Singlim kofeni yoqtirmaydi. U kofe ichmaydi.',
        },
      ],
      ieltsQuestion: 'Is there any food you don’t like?',
      ieltsSample: 'I don’t like very spicy food because it hurts my stomach.',
      ieltsSampleTranslation: 'Juda achchiq ovqatni yoqtirmayman, chunki undan qornim og‘riydi.',
    },
    'en-a1-u2-l5': {
      objective: 'Do va does bilan kun tartibi haqida savol bering va javobni kengaytiring.',
      phrases: ['Do you…?', 'Does she…?', 'How often do you…?'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Do you study English every day?\nB: Yes, I do. I study after dinner.\nA: Does your brother study with you?\nB: No, he doesn’t. He works in the evening.\nA: Where do you study?\nB: At home.',
        transcript:
          'A: Do you study English every day?\nB: Yes, I do. I study after dinner.\nA: Does your brother study with you?\nB: No, he doesn’t. He works in the evening.\nA: Where do you study?\nB: At home.',
        translation:
          'A: Har kuni ingliz tilini o‘rganasizmi?\nB: Ha. Kechki ovqatdan keyin o‘rganaman.\nA: Akangiz siz bilan o‘rganadimi?\nB: Yo‘q. U kechqurun ishlaydi.\nA: Qayerda o‘qiysiz?\nB: Uyda.',
        exercises: [
          {
            id: 'en-a1-u2-l5-listen-1',
            type: 'multiple-choice',
            prompt: 'When does speaker B study?',
            options: ['Before breakfast', 'After dinner', 'At noon'],
            correctAnswer: 1,
            explanation: 'I study after dinner.',
          },
          {
            id: 'en-a1-u2-l5-listen-2',
            type: 'multiple-choice',
            prompt: 'Does the brother study with speaker B?',
            options: ['Yes', 'Not stated', 'No'],
            correctAnswer: 2,
            explanation: 'No, he doesn’t.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u2-l5-speak-1',
          prompt: 'How often do you study English?',
          translation: 'Ingliz tilini qanchalik tez-tez o‘rganasiz?',
          sampleAnswer: 'I study English every day. I usually study at home.',
          sampleTranslation: 'Men har kuni ingliz tilini o‘rganaman. Odatda uyda o‘qiyman.',
        },
        {
          id: 'en-a1-u2-l5-speak-2',
          prompt: 'Ask me about my daily routine using do and does.',
          translation: 'Do va does bilan kun tartibi haqida savollar bering.',
          sampleAnswer: 'What time do you get up? Does your family have breakfast together?',
          sampleTranslation: 'Soat nechada turasiz? Oilangiz birga nonushta qiladimi?',
        },
      ],
      ieltsQuestion: 'Do you prefer studying alone or with other people?',
      ieltsSample: 'I prefer studying alone because I can concentrate better.',
      ieltsSampleTranslation:
        'Yolg‘iz o‘qishni afzal ko‘raman, chunki yaxshiroq diqqat qila olaman.',
    },
    'en-a1-u4-l5': {
      objective: 'Odatiy kuningiz bilan hozir qilayotgan ishingizni solishtiring.',
      phrases: ['I usually…', 'Today I am…', 'She …s, but now she is…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: I usually walk to work, but today I am taking the bus.\nB: Why?\nA: It is raining. My sister usually studies at home, but today she is studying at the library.\nB: I am staying at home today.',
        transcript:
          'A: I usually walk to work, but today I am taking the bus.\nB: Why?\nA: It is raining. My sister usually studies at home, but today she is studying at the library.\nB: I am staying at home today.',
        translation:
          'A: Men odatda ishga piyoda boraman, lekin bugun avtobusda ketyapman.\nB: Nega?\nA: Yomg‘ir yog‘yapti. Singlim odatda uyda o‘qiydi, lekin bugun kutubxonada o‘qiyapti.\nB: Men bugun uyda qolyapman.',
        exercises: [
          {
            id: 'en-a1-u4-l5-listen-1',
            type: 'multiple-choice',
            prompt: 'How does speaker A usually go to work?',
            options: ['By bus', 'On foot', 'By train'],
            correctAnswer: 1,
            explanation: 'I usually walk to work.',
          },
          {
            id: 'en-a1-u4-l5-listen-2',
            type: 'multiple-choice',
            prompt: 'Where is the sister studying today?',
            options: ['At the library', 'At home', 'At work'],
            correctAnswer: 0,
            explanation: 'Today she is studying at the library.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u4-l5-speak-1',
          prompt: 'What do you usually do in the evening, and what are you doing now?',
          translation: 'Kechqurun odatda nima qilasiz va hozir nima qilyapsiz?',
          sampleAnswer: 'I usually read in the evening. Now I am practising English.',
          sampleTranslation:
            'Men kechqurun odatda kitob o‘qiyman. Hozir ingliz tilini mashq qilyapman.',
        },
        {
          id: 'en-a1-u4-l5-speak-2',
          prompt: 'Describe someone’s usual routine and what they are doing today.',
          translation: 'Bir odamning odati va bugungi ishini solishtiring.',
          sampleAnswer: 'My sister usually studies at home. Today she is studying at the library.',
          sampleTranslation: 'Singlim odatda uyda o‘qiydi. Bugun kutubxonada o‘qiyapti.',
        },
      ],
      ieltsQuestion: 'Is your routine different at weekends?',
      ieltsSample:
        'Yes. I usually get up early on weekdays, but at weekends I sleep a little longer.',
      ieltsSampleTranslation:
        'Ha. Ish kunlari odatda erta turaman, lekin dam olish kunlari biroz uzoqroq uxlayman.',
    },
    'en-a1-u1-have-got': {
      objective: 'Egalik qiladigan narsalaringizni ayting va sherigingizdan so‘rang.',
      phrases: ['I have got…', 'I haven’t got…', 'Have you got…?'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Have you got a laptop?\nB: Yes, I have. I use it for my studies.\nA: Has your sister got one too?\nB: No, she hasn’t. She has got a tablet.\nA: I haven’t got a tablet, but I have got a phone.',
        transcript:
          'A: Have you got a laptop?\nB: Yes, I have. I use it for my studies.\nA: Has your sister got one too?\nB: No, she hasn’t. She has got a tablet.\nA: I haven’t got a tablet, but I have got a phone.',
        translation:
          'A: Noutbukingiz bormi?\nB: Ha. Undan o‘qish uchun foydalanaman.\nA: Singlingizda ham noutbuk bormi?\nB: Yo‘q. Unda planshet bor.\nA: Menda planshet yo‘q, lekin telefonim bor.',
        exercises: [
          {
            id: 'en-a1-u1-have-got-listen-1',
            type: 'multiple-choice',
            prompt: 'What does speaker B use for studying?',
            options: ['A laptop', 'A camera', 'A television'],
            correctAnswer: 0,
            explanation: 'I use it for my studies — laptop haqida.',
          },
          {
            id: 'en-a1-u1-have-got-listen-2',
            type: 'multiple-choice',
            prompt: 'What has the sister got?',
            options: ['A laptop', 'A tablet', 'A camera'],
            correctAnswer: 1,
            explanation: 'She has got a tablet.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-have-got-speak-1',
          prompt: 'What have you got in your bag?',
          translation: 'Sumkangizda nimalar bor?',
          sampleAnswer: 'I have got a book and two pens. I haven’t got a laptop in my bag.',
          sampleTranslation: 'Sumkamda kitob va ikkita ruchka bor. Sumkamda noutbuk yo‘q.',
        },
        {
          id: 'en-a1-u1-have-got-speak-2',
          prompt: 'Ask me about two things I own.',
          translation: 'Menda bor ikkita narsa haqida so‘rang.',
          sampleAnswer: 'Have you got a laptop? Have you got a bicycle?',
          sampleTranslation: 'Noutbukingiz bormi? Velosipedingiz bormi?',
        },
      ],
      ieltsQuestion: 'What do you use to study English?',
      ieltsSample: 'I have got a phone and a notebook. I use my phone to listen to English.',
      ieltsSampleTranslation: 'Menda telefon va daftar bor. Telefonimda inglizcha tinglayman.',
    },
    'en-a1-u1-was-were': {
      objective: 'Kecha qayerda bo‘lganingizni va holatingizni ayting.',
      phrases: ['I was…', 'We were…', 'Were you…?'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Where were you yesterday evening?\nB: I was at the library. My friends were there too.\nA: Was it busy?\nB: No, it wasn’t. It was quiet.\nA: I was at home. I was tired after work.',
        transcript:
          'A: Where were you yesterday evening?\nB: I was at the library. My friends were there too.\nA: Was it busy?\nB: No, it wasn’t. It was quiet.\nA: I was at home. I was tired after work.',
        translation:
          'A: Kecha kechqurun qayerda edingiz?\nB: Kutubxonada edim. Do‘stlarim ham u yerda edi.\nA: U yer gavjummidi?\nB: Yo‘q. Tinch edi.\nA: Men uyda edim. Ishdan keyin charchagan edim.',
        exercises: [
          {
            id: 'en-a1-u1-was-were-listen-1',
            type: 'multiple-choice',
            prompt: 'Where was speaker B?',
            options: ['At work', 'At the library', 'At home'],
            correctAnswer: 1,
            explanation: 'I was at the library.',
          },
          {
            id: 'en-a1-u1-was-were-listen-2',
            type: 'multiple-choice',
            prompt: 'Was the library busy?',
            options: ['Yes', 'Not stated', 'No'],
            correctAnswer: 2,
            explanation: 'No, it wasn’t. It was quiet.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-was-were-speak-1',
          prompt: 'Where were you yesterday evening?',
          translation: 'Kecha kechqurun qayerda edingiz?',
          sampleAnswer: 'I was at home with my family. We were tired but happy.',
          sampleTranslation: 'Men oilam bilan uyda edim. Biz charchagan, lekin xursand edik.',
        },
        {
          id: 'en-a1-u1-was-were-speak-2',
          prompt: 'Ask me where I was last weekend.',
          translation: 'O‘tgan dam olish kunlari qayerda bo‘lganimni so‘rang.',
          sampleAnswer: 'Where were you last weekend? Were you at home?',
          sampleTranslation: 'O‘tgan dam olish kunlari qayerda edingiz? Uyda edingizmi?',
        },
      ],
      ieltsQuestion: 'What was your hometown like when you were a child?',
      ieltsSample: 'It was quieter. There were fewer cars, and the streets were less busy.',
      ieltsSampleTranslation:
        'U tinchroq edi. Mashinalar kamroq, ko‘chalar esa uncha gavjum emas edi.',
    },
    'en-a1-u1-past-simple': {
      objective: 'O‘tgan dam olish kuni haqidagi voqealarni tartib bilan ayting.',
      phrases: ['I went…', 'Then I…', 'We …ed yesterday.'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: I visited my grandparents on Sunday.\nB: Did you stay for lunch?\nA: Yes. We ate together. Then I went for a walk.\nB: I stayed at home and cleaned my room.\nA: I got home at six.',
        transcript:
          'A: I visited my grandparents on Sunday.\nB: Did you stay for lunch?\nA: Yes. We ate together. Then I went for a walk.\nB: I stayed at home and cleaned my room.\nA: I got home at six.',
        translation:
          'A: Yakshanba kuni bobo-buvimnikiga bordim.\nB: Tushlikka qoldingizmi?\nA: Ha. Birga ovqatlandik. Keyin sayrga chiqdim.\nB: Men uyda qoldim va xonamni tozaladim.\nA: Men soat oltida uyga qaytdim.',
        exercises: [
          {
            id: 'en-a1-u1-past-simple-listen-1',
            type: 'multiple-choice',
            prompt: 'Who did speaker A visit?',
            options: ['A teacher', 'Grandparents', 'A neighbour'],
            correctAnswer: 1,
            explanation: 'I visited my grandparents.',
          },
          {
            id: 'en-a1-u1-past-simple-listen-2',
            type: 'multiple-choice',
            prompt: 'What did speaker B do?',
            options: ['Cleaned a room', 'Went for a walk', 'Visited grandparents'],
            correctAnswer: 0,
            explanation: 'I stayed at home and cleaned my room.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-past-simple-speak-1',
          prompt: 'What did you do last weekend?',
          translation: 'O‘tgan dam olish kunlari nima qildingiz?',
          sampleAnswer: 'I visited my grandparents. We ate lunch together. Then I went home.',
          sampleTranslation: 'Bobo-buvimnikiga bordim. Birga tushlik qildik. Keyin uyga qaytdim.',
        },
        {
          id: 'en-a1-u1-past-simple-speak-2',
          prompt: 'Tell me three things you did yesterday, in order.',
          translation: 'Kecha qilgan uchta ishingizni tartib bilan ayting.',
          sampleAnswer:
            'I got up at seven. Then I went to class. In the evening I studied English.',
          sampleTranslation:
            'Soat yettida turdim. Keyin darsga bordim. Kechqurun ingliz tilini o‘rgandim.',
        },
      ],
      ieltsQuestion: 'What did you do last weekend?',
      ieltsSample:
        'I visited my grandparents and had lunch with them. I enjoyed it because we had time to talk.',
      ieltsSampleTranslation:
        'Bobo-buvimnikiga bordim va ular bilan tushlik qildim. Suhbatlashishga vaqtimiz bo‘lgani uchun menga yoqdi.',
    },
    'en-a1-u1-past-simple-questions-negatives': {
      objective: 'O‘tgan voqea haqida savol bering va bo‘lmagan ishni ayting.',
      phrases: ['Did you…?', 'I didn’t…', 'Why did you…?'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Did you go to the market yesterday?\nB: Yes, I did, but I didn’t buy any clothes.\nA: What did you buy?\nB: I bought fruit. I didn’t stay long because it was busy.\nA: Did you walk home?\nB: No, I took the bus.',
        transcript:
          'A: Did you go to the market yesterday?\nB: Yes, I did, but I didn’t buy any clothes.\nA: What did you buy?\nB: I bought fruit. I didn’t stay long because it was busy.\nA: Did you walk home?\nB: No, I took the bus.',
        translation:
          'A: Kecha bozorga bordingizmi?\nB: Ha, lekin kiyim sotib olmadim.\nA: Nima sotib oldingiz?\nB: Meva oldim. Gavjum bo‘lgani uchun uzoq qolmadim.\nA: Uyga piyoda qaytdingizmi?\nB: Yo‘q, avtobusda qaytdim.',
        exercises: [
          {
            id: 'en-a1-u1-past-simple-questions-negatives-listen-1',
            type: 'multiple-choice',
            prompt: 'What did speaker B buy?',
            options: ['Clothes', 'Fruit', 'Books'],
            correctAnswer: 1,
            explanation: 'I bought fruit.',
          },
          {
            id: 'en-a1-u1-past-simple-questions-negatives-listen-2',
            type: 'multiple-choice',
            prompt: 'How did speaker B get home?',
            options: ['By bus', 'On foot', 'By taxi'],
            correctAnswer: 0,
            explanation: 'I took the bus.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-past-simple-questions-negatives-speak-1',
          prompt: 'What didn’t you do yesterday that you usually do?',
          translation: 'Kecha odatda qiladigan qaysi ishingizni qilmadingiz?',
          sampleAnswer: 'I didn’t study in the evening. I didn’t have time.',
          sampleTranslation: 'Kechqurun o‘qimadim. Vaqtim bo‘lmadi.',
        },
        {
          id: 'en-a1-u1-past-simple-questions-negatives-speak-2',
          prompt: 'Ask me two questions about my last weekend.',
          translation: 'O‘tgan dam olish kunlarim haqida ikkita savol bering.',
          sampleAnswer: 'Where did you go? Did you spend time with your family?',
          sampleTranslation: 'Qayerga bordingiz? Oilangiz bilan vaqt o‘tkazdingizmi?',
        },
      ],
      ieltsQuestion: 'Did you enjoy your last weekend?',
      ieltsSample: 'Yes, I did. I didn’t work, so I had time to relax.',
      ieltsSampleTranslation: 'Ha. Ishlamadim, shuning uchun dam olishga vaqtim bo‘ldi.',
    },
    'en-a1-u1-past-continuous': {
      objective: 'O‘tmishdagi aniq bir vaqtda davom etgan ishni tasvirlang.',
      phrases: ['I was …ing.', 'They were …ing.', 'At seven yesterday…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: What were you doing at seven yesterday?\nB: I was studying at home. My brother was cooking.\nA: Were your parents at home?\nB: Yes. They were watching a film.\nA: I was travelling home at that time.',
        transcript:
          'A: What were you doing at seven yesterday?\nB: I was studying at home. My brother was cooking.\nA: Were your parents at home?\nB: Yes. They were watching a film.\nA: I was travelling home at that time.',
        translation:
          'A: Kecha soat yettida nima qilayotgan edingiz?\nB: Uyda o‘qiyotgan edim. Akam ovqat tayyorlayotgan edi.\nA: Ota-onangiz uydamidi?\nB: Ha. Ular film ko‘rayotgan edi.\nA: Men o‘sha vaqtda uyga qaytayotgan edim.',
        exercises: [
          {
            id: 'en-a1-u1-past-continuous-listen-1',
            type: 'multiple-choice',
            prompt: 'What was speaker B doing?',
            options: ['Cooking', 'Studying', 'Travelling'],
            correctAnswer: 1,
            explanation: 'I was studying at home.',
          },
          {
            id: 'en-a1-u1-past-continuous-listen-2',
            type: 'multiple-choice',
            prompt: 'Who was watching a film?',
            options: ['The brother', 'Speaker A', 'The parents'],
            correctAnswer: 2,
            explanation: 'They were watching a film — parents haqida.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-past-continuous-speak-1',
          prompt: 'What were you doing at seven yesterday evening?',
          translation: 'Kecha kechqurun soat yettida nima qilayotgan edingiz?',
          sampleAnswer: 'I was studying English. My sister was cooking dinner.',
          sampleTranslation:
            'Men ingliz tilini o‘rganayotgan edim. Singlim kechki ovqat tayyorlayotgan edi.',
        },
        {
          id: 'en-a1-u1-past-continuous-speak-2',
          prompt: 'Imagine your family yesterday evening. Describe two people.',
          translation: 'Oilangizni kecha kechqurun tasavvur qiling. Ikki odamni tasvirlang.',
          sampleAnswer: 'My father was reading. My mother was talking to a friend.',
          sampleTranslation: 'Otam kitob o‘qiyotgan edi. Onam dugonasi bilan gaplashayotgan edi.',
        },
      ],
      ieltsQuestion: 'Do you prefer quiet or busy evenings?',
      ieltsSample:
        'I prefer quiet evenings. Yesterday at seven I was reading at home, and I felt relaxed.',
      ieltsSampleTranslation:
        'Men tinch oqshomlarni afzal ko‘raman. Kecha soat yettida uyda kitob o‘qiyotgan edim va o‘zimni xotirjam his qildim.',
    },
    'en-a1-u1-past-simple-vs-continuous': {
      objective: 'Davom etayotgan ishga boshqa voqea aralashganini hikoya qiling.',
      phrases: ['I was …ing when…', 'While I was …ing,…', 'Suddenly…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: I was walking home when it started to rain.\nB: What did you do?\nA: I ran into a café. While I was waiting there, my sister called.\nB: Did she help you?\nA: Yes. She came with an umbrella.',
        transcript:
          'A: I was walking home when it started to rain.\nB: What did you do?\nA: I ran into a café. While I was waiting there, my sister called.\nB: Did she help you?\nA: Yes. She came with an umbrella.',
        translation:
          'A: Uyga piyoda ketayotganimda yomg‘ir yog‘a boshladi.\nB: Nima qildingiz?\nA: Kafega yugurib kirdim. U yerda kutayotganimda singlim qo‘ng‘iroq qildi.\nB: U yordam berdimi?\nA: Ha. U soyabon bilan keldi.',
        exercises: [
          {
            id: 'en-a1-u1-past-simple-vs-continuous-listen-1',
            type: 'multiple-choice',
            prompt: 'What started while speaker A was walking?',
            options: ['A film', 'Rain', 'A lesson'],
            correctAnswer: 1,
            explanation: 'It started to rain.',
          },
          {
            id: 'en-a1-u1-past-simple-vs-continuous-listen-2',
            type: 'multiple-choice',
            prompt: 'What did the sister bring?',
            options: ['An umbrella', 'A phone', 'A book'],
            correctAnswer: 0,
            explanation: 'She came with an umbrella.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-past-simple-vs-continuous-speak-1',
          prompt: 'Tell me about a time something interrupted you.',
          translation: 'Biror ish qilayotganingizda sizni chalg‘itgan voqeani ayting.',
          sampleAnswer: 'I was studying when my friend called. We talked for five minutes.',
          sampleTranslation: 'O‘qiyotganimda do‘stim qo‘ng‘iroq qildi. Besh daqiqa gaplashdik.',
        },
        {
          id: 'en-a1-u1-past-simple-vs-continuous-speak-2',
          prompt: 'Make a short story using while and when.',
          translation: 'While va when bilan qisqa hikoya ayting.',
          sampleAnswer:
            'While I was cooking, I heard a noise. I was looking outside when the phone rang.',
          sampleTranslation:
            'Ovqat tayyorlayotganimda tovush eshitdim. Tashqariga qarayotganimda telefon jiringladi.',
        },
      ],
      ieltsQuestion: 'Have you ever been caught in the rain?',
      ieltsSample:
        'Yes. I was walking home when it started to rain. I waited in a café until it stopped.',
      ieltsSampleTranslation:
        'Ha. Uyga piyoda ketayotganimda yomg‘ir yog‘a boshladi. To‘xtaguncha kafeda kutdim.',
    },
    'en-a1-u1-present-perfect': {
      objective: 'Hozirgi holatni tushuntirish uchun yaqinda bajarilgan ishni ayting.',
      phrases: ['I have…', 'She has…', 'I can’t … because I have…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Why are you waiting outside?\nB: I have lost my key. I can’t open the door.\nA: Has your brother come home?\nB: Yes. He has found his key, so we can go inside.\nA: That’s good news.',
        transcript:
          'A: Why are you waiting outside?\nB: I have lost my key. I can’t open the door.\nA: Has your brother come home?\nB: Yes. He has found his key, so we can go inside.\nA: That’s good news.',
        translation:
          'A: Nega tashqarida kutyapsiz?\nB: Kalitimni yo‘qotib qo‘ydim. Eshikni ocha olmayapman.\nA: Akangiz uyga keldimi?\nB: Ha. U kalitini topdi, shuning uchun ichkariga kira olamiz.\nA: Yaxshi xabar ekan.',
        exercises: [
          {
            id: 'en-a1-u1-present-perfect-listen-1',
            type: 'multiple-choice',
            prompt: 'Why can’t speaker B open the door?',
            options: ['The key is lost', 'The door is broken', 'It is raining'],
            correctAnswer: 0,
            explanation: 'I have lost my key.',
          },
          {
            id: 'en-a1-u1-present-perfect-listen-2',
            type: 'multiple-choice',
            prompt: 'Who has found a key?',
            options: ['Speaker A', 'The brother', 'A neighbour'],
            correctAnswer: 1,
            explanation: 'He has found his key — brother haqida.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-present-perfect-speak-1',
          prompt: 'Tell me about something you have finished today.',
          translation: 'Bugun tugatgan biror ishingizni ayting.',
          sampleAnswer: 'I have finished my homework. Now I can relax.',
          sampleTranslation: 'Uy vazifamni tugatdim. Endi dam olishim mumkin.',
        },
        {
          id: 'en-a1-u1-present-perfect-speak-2',
          prompt: 'Explain a problem using have lost or have forgotten.',
          translation: 'Have lost yoki have forgotten bilan muammoni tushuntiring.',
          sampleAnswer: 'I have forgotten my password. I can’t open my account.',
          sampleTranslation: 'Parolimni unutib qo‘ydim. Hisobimga kira olmayapman.',
        },
      ],
      ieltsQuestion: 'What have you done to improve your English?',
      ieltsSample:
        'I have joined an English class and practised with flashcards. These activities help me remember words.',
      ieltsSampleTranslation:
        'Ingliz tili darsiga qatnay boshladim va flashcardlar bilan mashq qildim. Bu mashg‘ulotlar so‘zlarni eslab qolishimga yordam beradi.',
    },
    'en-a1-u1-present-perfect-just-already-yet': {
      objective: 'Yaqinda bajarilgan va hali tugamagan ishlarni farqlang.',
      phrases: ['I have just…', 'I have already…', 'I haven’t … yet.'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Have you finished your homework yet?\nB: Yes, I have just finished it.\nA: Have you had lunch?\nB: Not yet. My sister has already eaten, but I haven’t.\nA: Let’s have lunch now.',
        transcript:
          'A: Have you finished your homework yet?\nB: Yes, I have just finished it.\nA: Have you had lunch?\nB: Not yet. My sister has already eaten, but I haven’t.\nA: Let’s have lunch now.',
        translation:
          'A: Uy vazifangizni bajarib bo‘ldingizmi?\nB: Ha, hozirgina tugatdim.\nA: Tushlik qildingizmi?\nB: Hali yo‘q. Singlim allaqachon ovqatlandi, lekin men hali ovqatlanmadim.\nA: Hozir tushlik qilaylik.',
        exercises: [
          {
            id: 'en-a1-u1-present-perfect-just-already-yet-listen-1',
            type: 'multiple-choice',
            prompt: 'What has speaker B just finished?',
            options: ['Lunch', 'Homework', 'A film'],
            correctAnswer: 1,
            explanation: 'I have just finished it — homework haqida.',
          },
          {
            id: 'en-a1-u1-present-perfect-just-already-yet-listen-2',
            type: 'multiple-choice',
            prompt: 'Who has already eaten?',
            options: ['Speaker B', 'The teacher', 'The sister'],
            correctAnswer: 2,
            explanation: 'My sister has already eaten.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-present-perfect-just-already-yet-speak-1',
          prompt: 'Tell me one thing you have just done and one thing you haven’t done yet.',
          translation: 'Hozirgina qilgan bitta va hali qilmagan bitta ishingizni ayting.',
          sampleAnswer: 'I have just finished a lesson. I haven’t had lunch yet.',
          sampleTranslation: 'Hozirgina bir darsni tugatdim. Hali tushlik qilmadim.',
        },
        {
          id: 'en-a1-u1-present-perfect-just-already-yet-speak-2',
          prompt: 'Ask me if I have finished something yet.',
          translation: 'Biror ishni tugatganimni yet bilan so‘rang.',
          sampleAnswer: 'Have you finished your work yet? Have you had lunch yet?',
          sampleTranslation: 'Ishingizni tugatib bo‘ldingizmi? Tushlik qilib bo‘ldingizmi?',
        },
      ],
      ieltsQuestion: 'Have you learned anything useful recently?',
      ieltsSample:
        'Yes. I have just learned how to use a new study app. I have already used it for two lessons.',
      ieltsSampleTranslation:
        'Ha. Yangi o‘quv ilovasidan foydalanishni hozirgina o‘rgandim. Unda allaqachon ikkita dars bajardim.',
    },
    'en-a1-u1-present-perfect-experience': {
      objective: 'Tajriba haqida so‘rang va o‘z tajribangizni ayting.',
      phrases: ['Have you ever…?', 'I have never…', 'Yes, I have.'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Have you ever ridden a horse?\nB: Yes, I have. I rode one last summer.\nA: Have you ever flown in a plane?\nB: No, I haven’t. Have you?\nA: Yes, I have, but I have never travelled alone.',
        transcript:
          'A: Have you ever ridden a horse?\nB: Yes, I have. I rode one last summer.\nA: Have you ever flown in a plane?\nB: No, I haven’t. Have you?\nA: Yes, I have, but I have never travelled alone.',
        translation:
          'A: Hech ot minib ko‘rganmisiz?\nB: Ha. O‘tgan yozda minganman.\nA: Hech samolyotda uchganmisiz?\nB: Yo‘q. Siz-chi?\nA: Ha, lekin hech qachon yolg‘iz sayohat qilmaganman.',
        exercises: [
          {
            id: 'en-a1-u1-present-perfect-experience-listen-1',
            type: 'multiple-choice',
            prompt: 'What has speaker B done?',
            options: ['Travelled alone', 'Ridden a horse', 'Flown in a plane'],
            correctAnswer: 1,
            explanation: 'Yes, I have — riding a horse haqida.',
          },
          {
            id: 'en-a1-u1-present-perfect-experience-listen-2',
            type: 'multiple-choice',
            prompt: 'What has speaker A never done?',
            options: ['Ridden a horse', 'Flown in a plane', 'Travelled alone'],
            correctAnswer: 2,
            explanation: 'I have never travelled alone.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-present-perfect-experience-speak-1',
          prompt: 'Have you ever tried a new sport or food?',
          translation: 'Yangi sport yoki taomni sinab ko‘rganmisiz?',
          sampleAnswer: 'Yes, I have tried sushi. It was different from the food I usually eat.',
          sampleTranslation:
            'Ha, sushi tatib ko‘rganman. U odatda yeydigan ovqatlarimdan boshqacha edi.',
        },
        {
          id: 'en-a1-u1-present-perfect-experience-speak-2',
          prompt: 'Ask me two questions about my experiences.',
          translation: 'Tajribalarim haqida ikkita savol bering.',
          sampleAnswer: 'Have you ever ridden a horse? Have you ever visited Bukhara?',
          sampleTranslation: 'Ot minib ko‘rganmisiz? Buxoroga borib ko‘rganmisiz?',
        },
      ],
      ieltsQuestion: 'Have you ever travelled alone?',
      ieltsSample:
        'Yes, I have. I travelled to Tashkent alone last year. I enjoyed planning the trip myself.',
      ieltsSampleTranslation:
        'Ha. O‘tgan yili Toshkentga yolg‘iz bordim. Safarni o‘zim rejalash menga yoqdi.',
    },
    'en-a1-u1-present-perfect-how-long': {
      objective: 'Davom etayotgan holat qancha vaqtdan beri borligini so‘rang.',
      phrases: ['How long have you…?', 'I have … for…', 'I have … since…'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: How long have you lived here?\nB: I have lived here for three years.\nA: How long have you known your neighbour?\nB: Since I moved here. We have been friends for three years.\nA: That’s lovely.',
        transcript:
          'A: How long have you lived here?\nB: I have lived here for three years.\nA: How long have you known your neighbour?\nB: Since I moved here. We have been friends for three years.\nA: That’s lovely.',
        translation:
          'A: Bu yerda qancha vaqtdan beri yashaysiz?\nB: Uch yildan beri shu yerda yashayman.\nA: Qo‘shningizni qanchadan beri taniysiz?\nB: Bu yerga ko‘chib kelganimdan beri. Uch yildan beri do‘stmiz.\nA: Juda yaxshi.',
        exercises: [
          {
            id: 'en-a1-u1-present-perfect-how-long-listen-1',
            type: 'multiple-choice',
            prompt: 'How long has speaker B lived there?',
            options: ['One year', 'Three years', 'Five years'],
            correctAnswer: 1,
            explanation: 'For three years.',
          },
          {
            id: 'en-a1-u1-present-perfect-how-long-listen-2',
            type: 'multiple-choice',
            prompt: 'When did speaker B meet the neighbour?',
            options: ['Before moving', 'Yesterday', 'When moving there'],
            correctAnswer: 2,
            explanation: 'Since I moved here.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-present-perfect-how-long-speak-1',
          prompt: 'How long have you lived in your town?',
          translation: 'Shahringizda qancha vaqtdan beri yashaysiz?',
          sampleAnswer: 'I have lived in Samarkand for five years. I like living here.',
          sampleTranslation:
            'Samarqandda besh yildan beri yashayman. Bu yerda yashash menga yoqadi.',
        },
        {
          id: 'en-a1-u1-present-perfect-how-long-speak-2',
          prompt: 'Ask me how long I have known a friend.',
          translation: 'Do‘stimni qanchadan beri tanishimni so‘rang.',
          sampleAnswer: 'How long have you known your best friend?',
          sampleTranslation: 'Eng yaqin do‘stingizni qanchadan beri taniysiz?',
        },
      ],
      ieltsQuestion: 'How long have you lived in your current home?',
      ieltsSample:
        'I have lived in my current home for three years. It is close to my school, which is convenient.',
      ieltsSampleTranslation:
        'Hozirgi uyimda uch yildan beri yashayman. U maktabimga yaqin va bu qulay.',
    },
    'en-a1-u1-for-since-ago': {
      objective: 'Davomiylik, boshlanish va o‘tgan vaqtni to‘g‘ri ayting.',
      phrases: ['for two years', 'since Monday', 'three days ago'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: How long have you worked here?\nB: For two years. I started two years ago.\nA: Have you known Sara for a long time?\nB: Yes, we have been friends since school.\nA: I met her three days ago.',
        transcript:
          'A: How long have you worked here?\nB: For two years. I started two years ago.\nA: Have you known Sara for a long time?\nB: Yes, we have been friends since school.\nA: I met her three days ago.',
        translation:
          'A: Bu yerda qancha vaqtdan beri ishlaysiz?\nB: Ikki yildan beri. Ikki yil oldin ish boshlaganman.\nA: Sarani anchadan beri taniysizmi?\nB: Ha, maktab davridan beri do‘stmiz.\nA: Men uni uch kun oldin uchratdim.',
        exercises: [
          {
            id: 'en-a1-u1-for-since-ago-listen-1',
            type: 'multiple-choice',
            prompt: 'When did speaker B start the job?',
            options: ['Two days ago', 'Two years ago', 'At school'],
            correctAnswer: 1,
            explanation: 'I started two years ago.',
          },
          {
            id: 'en-a1-u1-for-since-ago-listen-2',
            type: 'multiple-choice',
            prompt: 'Who met Sara three days ago?',
            options: ['Speaker A', 'Speaker B', 'Both speakers'],
            correctAnswer: 0,
            explanation: 'A: I met her three days ago.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-for-since-ago-speak-1',
          prompt: 'Say how long you have studied English and when you started.',
          translation:
            'Ingliz tilini qancha vaqtdan beri o‘rganishingiz va qachon boshlaganingizni ayting.',
          sampleAnswer: 'I have studied English for six months. I started six months ago.',
          sampleTranslation:
            'Olti oydan beri ingliz tilini o‘rganaman. Olti oy oldin boshlaganman.',
        },
        {
          id: 'en-a1-u1-for-since-ago-speak-2',
          prompt: 'Tell me about a friendship using since.',
          translation: 'Since bilan bir do‘stligingiz haqida ayting.',
          sampleAnswer: 'I have known Ali since school. We have been friends for ten years.',
          sampleTranslation: 'Alini maktab davridan beri taniyman. O‘n yildan beri do‘stmiz.',
        },
      ],
      ieltsQuestion: 'How long have you been interested in learning languages?',
      ieltsSample:
        'I have been interested in languages since school. I started learning English two years ago.',
      ieltsSampleTranslation:
        'Maktab davridan beri tillarga qiziqaman. Ikki yil oldin ingliz tilini o‘rgana boshladim.',
    },
    'en-a1-u1-present-perfect-vs-past-simple': {
      objective: 'Tajriba yoki natijani ayting, keyin aniq o‘tgan vaqtni tushuntiring.',
      phrases: ['I have…', 'I … yesterday.', 'When did you…?'],
      listening: {
        title: 'Qisqa suhbat',
        instructions:
          'Avval eshiting va savollarga javob bering. So‘ng suhbatdagi ikkita gapni ovoz chiqarib takrorlang.',
        audioText:
          'A: Have you ever been to Bukhara?\nB: Yes, I have. I went there last year.\nA: What did you see?\nB: I visited the old city. I have taken lots of photos, and I can show you some now.\nA: That would be great.',
        transcript:
          'A: Have you ever been to Bukhara?\nB: Yes, I have. I went there last year.\nA: What did you see?\nB: I visited the old city. I have taken lots of photos, and I can show you some now.\nA: That would be great.',
        translation:
          'A: Buxoroga borib ko‘rganmisiz?\nB: Ha. O‘tgan yili bordim.\nA: Nimalarni ko‘rdingiz?\nB: Eski shaharga bordim. Ko‘p surat olganman, hozir ba’zilarini ko‘rsatishim mumkin.\nA: Juda yaxshi bo‘lardi.',
        exercises: [
          {
            id: 'en-a1-u1-present-perfect-vs-past-simple-listen-1',
            type: 'multiple-choice',
            prompt: 'When did speaker B go to Bukhara?',
            options: ['Yesterday', 'Last year', 'Last week'],
            correctAnswer: 1,
            explanation: 'I went there last year.',
          },
          {
            id: 'en-a1-u1-present-perfect-vs-past-simple-listen-2',
            type: 'multiple-choice',
            prompt: 'What can speaker B show now?',
            options: ['Tickets', 'Books', 'Photos'],
            correctAnswer: 2,
            explanation: 'I can show you some — photos haqida.',
          },
        ],
      },
      questions: [
        {
          id: 'en-a1-u1-present-perfect-vs-past-simple-speak-1',
          prompt: 'Tell me about a place you have visited. When did you go?',
          translation: 'Borgan biror joyingizni ayting. Qachon borgansiz?',
          sampleAnswer: 'I have visited Bukhara. I went there last year with my family.',
          sampleTranslation: 'Buxoroga borganman. O‘tgan yili oilam bilan bordim.',
        },
        {
          id: 'en-a1-u1-present-perfect-vs-past-simple-speak-2',
          prompt: 'Say what you have done today and one thing you did yesterday.',
          translation: 'Bugun qilgan bir va kecha qilgan bir ishingizni ayting.',
          sampleAnswer:
            'I have finished an English lesson today. Yesterday I studied at the library.',
          sampleTranslation: 'Bugun bir ingliz tili darsini tugatdim. Kecha kutubxonada o‘qidim.',
        },
      ],
      ieltsQuestion: 'Have you visited any interesting places recently?',
      ieltsSample:
        'Yes, I have visited Bukhara. I went there last month and really enjoyed the old buildings.',
      ieltsSampleTranslation:
        'Ha, Buxoroga bordim. O‘tgan oy bordim va qadimiy binolar menga juda yoqdi.',
    },
  };

export const NEXT_SPEAKING_QUIZZES: Record<string, [string, string[], number, string][]> = {
  'en-a1-u2-l4': [
    [
      'She ___ coffee.',
      ["don't like", "doesn't like", "doesn't likes"],
      1,
      'She bilan doesn’t va asosiy fe’l ishlatiladi.',
    ],
    [
      'I ___ TV in the morning.',
      ["doesn't watch", "don't watch", 'not watch'],
      1,
      'I bilan don’t ishlatiladi.',
    ],
    ["He doesn't ___ meat.", ['eats', 'eating', 'eat'], 2, 'Doesn’t dan keyin eat keladi.'],
    [
      'Choose the correct negative sentence.',
      ["We don't work on Sundays.", "We doesn't work on Sundays.", 'We not work on Sundays.'],
      0,
      'We bilan don’t ishlatiladi.',
    ],
    [
      'My brother ___ late.',
      ["don't get up", "doesn't gets up", "doesn't get up"],
      2,
      'My brother bilan doesn’t va get up ishlatiladi.',
    ],
  ],
  'en-a1-u2-l5': [
    ['___ you live near your school?', ['Does', 'Do', 'Are'], 1, 'You bilan do ishlatiladi.'],
    ['___ she work on Saturdays?', ['Does', 'Do', 'Is'], 0, 'She bilan does ishlatiladi.'],
    ['Where does he ___?', ['lives', 'living', 'live'], 2, 'Does dan keyin live keladi.'],
    [
      'Do they study here? — Yes, ___.',
      ['they are', 'they do', 'they does'],
      1,
      'Do savoliga do bilan qisqa javob beriladi.',
    ],
    [
      'Choose the correct question.',
      ['How often does she exercise?', 'How often she exercises?', 'How often do she exercise?'],
      0,
      'Savol tartibi how often + does + she + exercise.',
    ],
  ],
  'en-a1-u4-l5': [
    [
      'She usually ___ to school.',
      ['walks', 'is walking', 'walk'],
      0,
      'Usually odatiy ishni bildiradi, she bilan walks.',
    ],
    [
      'Look! It ___ outside.',
      ['rains', 'rain', 'is raining'],
      2,
      'Look ayni paytdagi ishga e’tibor qaratadi.',
    ],
    [
      'I ___ this word. (Hozir ma’nosini tushunaman.)',
      ['am understanding', 'understand', 'understands'],
      1,
      'Understand bu ma’noda odatda Simple shaklida keladi.',
    ],
    [
      'We ___ dinner now.',
      ['have', 'has', 'are having'],
      2,
      'Now bilan bu yerda are having ishlatiladi.',
    ],
    [
      'He ___ at seven every day.',
      ['gets up', 'is getting up', 'get up'],
      0,
      'Every day odatni bildiradi.',
    ],
  ],
  'en-a1-u1-have-got': [
    ['She ___ got a camera.', ['have', 'has', 'is'], 1, 'She bilan has got.'],
    [
      'I ___ got a car. (Menda mashina yo‘q.)',
      ["haven't", "hasn't", "isn't"],
      0,
      'I bilan haven’t got.',
    ],
    ['___ you got a pen?', ['Has', 'Are', 'Have'], 2, 'Savolda Have you got…? ishlatiladi.'],
    [
      'He has got a tablet. Choose the equivalent sentence.',
      ['He have a tablet.', 'He has a tablet.', 'He is a tablet.'],
      1,
      'Has got va has bu yerda egalikni bildiradi.',
    ],
    [
      'Have they got a dog? — Yes, ___.',
      ['they are', 'they have', 'they has'],
      1,
      'Have got savoliga have bilan qisqa javob.',
    ],
  ],
  'en-a1-u1-was-were': [
    ['I ___ tired yesterday.', ['were', 'was', 'am'], 1, 'I bilan was.'],
    ['They ___ at home last night.', ['were', 'was', 'are'], 0, 'They bilan were.'],
    ['___ she at the library?', ['Were', 'Is', 'Was'], 2, 'O‘tgan holat uchun Was she…?'],
    [
      'We ___ late. (Biz kechikmagan edik.)',
      ["wasn't", "weren't", "aren't"],
      1,
      'We bilan weren’t.',
    ],
    [
      'Were you busy? — Yes, ___.',
      ['I was', 'I were', 'I am'],
      0,
      'You ga javobda o‘zingiz uchun I was deyiladi.',
    ],
  ],
  'en-a1-u1-past-simple': [
    [
      'She ___ her aunt yesterday.',
      ['visits', 'visited', 'visiting'],
      1,
      'Yesterday uchun visited.',
    ],
    ['We ___ to the park last Sunday.', ['go', 'gone', 'went'], 2, 'Go ning o‘tgan shakli went.'],
    [
      'I ___ a new book last week.',
      ['bought', 'buy', 'buyed'],
      0,
      'Buy ning o‘tgan shakli bought.',
    ],
    [
      'He ___ home at six yesterday.',
      ['arrives', 'arrived', 'arriving'],
      1,
      'O‘tmishda tugagan ish uchun arrived.',
    ],
    [
      'They ___ lunch together yesterday.',
      ['eaten', 'eat', 'ate'],
      2,
      'Eat ning o‘tgan shakli ate.',
    ],
  ],
  'en-a1-u1-past-simple-questions-negatives': [
    ['Did she ___ you?', ['called', 'call', 'calls'], 1, 'Did dan keyin call.'],
    [
      "We didn't ___ the film.",
      ['watch', 'watched', 'watching'],
      0,
      'Didn’t dan keyin asosiy shakl.',
    ],
    ['Where ___ you go yesterday?', ['do', 'were', 'did'], 2, 'O‘tgan ish uchun did.'],
    [
      'Did he come? — No, ___.',
      ["he doesn't", "he didn't", "he wasn't"],
      1,
      'Did savoliga didn’t bilan inkor javob.',
    ],
    [
      'Choose the correct negative sentence.',
      ["She didn't buy anything.", "She didn't bought anything.", 'She not buy anything.'],
      0,
      'Didn’t dan keyin buy ishlatiladi.',
    ],
  ],
  'en-a1-u1-past-continuous': [
    ['She ___ studying at eight yesterday.', ['were', 'was', 'is'], 1, 'She bilan was.'],
    ['They were ___ dinner at six.', ['have', 'had', 'having'], 2, 'Were dan keyin -ing shakli.'],
    ['What ___ you doing at noon yesterday?', ['were', 'was', 'did'], 0, 'You bilan were doing.'],
    [
      'I ___ watching TV at that time. (Ko‘rmayotgan edim.)',
      ["weren't", "wasn't", "didn't"],
      1,
      'I bilan wasn’t watching.',
    ],
    [
      'Choose the correct sentence.',
      ['He was work.', 'He were working.', 'He was working.'],
      2,
      'He + was + working.',
    ],
  ],
  'en-a1-u1-past-simple-vs-continuous': [
    [
      'I was sleeping when the phone ___.',
      ['ring', 'was ringing', 'rang'],
      2,
      'Qisqa voqea Past Simple bilan beriladi.',
    ],
    [
      'While she ___, someone knocked.',
      ['was cooking', 'cooked', 'cooks'],
      0,
      'Davom etayotgan fon ishi was cooking.',
    ],
    [
      'They were walking when it ___ to snow.',
      ['was starting', 'started', 'starts'],
      1,
      'Boshlangan voqea started bilan beriladi.',
    ],
    [
      'Choose the correct sentence.',
      [
        'He was reading when I arrived.',
        'He reading when I arrived.',
        'He was read when I arrived.',
      ],
      0,
      'Davomli ish was reading, qisqa voqea arrived.',
    ],
    [
      'While I was running, I ___ my phone.',
      ['was drop', 'dropping', 'dropped'],
      2,
      'Qisqa tugagan voqea dropped.',
    ],
  ],
  'en-a1-u1-present-perfect': [
    ['She ___ finished her work.', ['have', 'has', 'is'], 1, 'She bilan has + V3.'],
    ['I have ___ my key.', ['lose', 'losing', 'lost'], 2, 'Lose ning V3 shakli lost.'],
    ['They ___ arrived.', ['have', 'has', 'are'], 0, 'They bilan have arrived.'],
    ['He has ___ his homework.', ['do', 'done', 'did'], 1, 'Do ning V3 shakli done.'],
    [
      'Choose the correct sentence.',
      ['She have left.', 'She has leave.', 'She has left.'],
      2,
      'She + has + left.',
    ],
  ],
  'en-a1-u1-present-perfect-just-already-yet': [
    [
      'She has ___ arrived. (Hozirgina.)',
      ['yet', 'just', 'ever'],
      1,
      'Just yordamchi fe’ldan keyin keladi.',
    ],
    ["I haven't finished ___.", ['already', 'just', 'yet'], 2, 'Yet inkor gapning oxirida keladi.'],
    ['Have you eaten ___?', ['yet', 'since', 'ago'], 0, 'Yet savolda kutilgan ishni so‘raydi.'],
    ['He has ___ left. (Allaqachon.)', ['yet', 'already', 'ago'], 1, 'Already allaqachon degani.'],
    [
      'Choose the correct sentence.',
      ["I haven't called yet.", "I haven't yet called ago.", 'I have yet already called.'],
      0,
      'Yet inkorda odatda gap oxirida keladi.',
    ],
  ],
  'en-a1-u1-present-perfect-experience': [
    ['Have you ___ visited London?', ['ago', 'ever', 'since'], 1, 'Ever tajriba haqida so‘raydi.'],
    ['She has never ___ a horse.', ['rode', 'ride', 'ridden'], 2, 'Ride ning V3 shakli ridden.'],
    [
      'Have they tried sushi? — Yes, ___.',
      ['they have', 'they do', 'they are'],
      0,
      'Have savoliga have bilan javob.',
    ],
    [
      'I have ___ travelled alone. (Hech qachon.)',
      ['yet', 'never', 'ago'],
      1,
      'Never hech qachon degani.',
    ],
    [
      'Choose the correct question.',
      ['Have you ever seen snow?', 'Did you ever seen snow?', 'Have you ever saw snow?'],
      0,
      'Have + ega + ever + V3.',
    ],
  ],
  'en-a1-u1-present-perfect-how-long': [
    ['How long ___ you lived here?', ['have', 'has', 'are'], 0, 'You bilan have.'],
    ['She has ___ him for years.', ['knew', 'known', 'know'], 1, 'Know ning V3 shakli known.'],
    ['How long has he ___ this car?', ['has', 'have', 'had'], 2, 'Have ning V3 shakli had.'],
    [
      'We ___ friends since school.',
      ['are been', 'have been', 'has been'],
      1,
      'We bilan have been.',
    ],
    [
      'Choose the correct question.',
      ['How long have you known her?', 'How long do you known her?', 'How long have you knew her?'],
      0,
      'How long + have + ega + V3.',
    ],
  ],
  'en-a1-u1-for-since-ago': [
    [
      'I have lived here ___ two years.',
      ['since', 'for', 'ago'],
      1,
      'For vaqt davomiyligi bilan keladi.',
    ],
    [
      'She has worked here ___ 2020.',
      ['for', 'ago', 'since'],
      2,
      'Since boshlanish nuqtasini bildiradi.',
    ],
    [
      'They moved here three days ___.',
      ['ago', 'since', 'for'],
      0,
      'Ago o‘tgan vaqt bilan Past Simple da keladi.',
    ],
    ['We have known him ___ Monday.', ['for', 'since', 'ago'], 1, 'Monday boshlanish nuqtasi.'],
    [
      'I bought this phone a year ___.',
      ['since', 'for', 'ago'],
      2,
      'Bought bilan o‘tgan vaqt ago orqali beriladi.',
    ],
  ],
  'en-a1-u1-present-perfect-vs-past-simple': [
    [
      'I ___ her yesterday.',
      ['have seen', 'saw', 'see'],
      1,
      'Yesterday tugagan vaqt, saw ishlatiladi.',
    ],
    [
      'I cannot get in. I ___ my key.',
      ['lose', 'losing', 'have lost'],
      2,
      'Hozirgi natija uchun have lost.',
    ],
    [
      'When ___ you buy this book?',
      ['did', 'have', 'has'],
      0,
      'Aniq o‘tgan vaqtni so‘rash uchun did.',
    ],
    [
      'She ___ her homework last night.',
      ['has finished', 'finished', 'finishes'],
      1,
      'Last night bilan Past Simple.',
    ],
    ['Have you ever ___ a horse?', ['rode', 'ride', 'ridden'], 2, 'Tajriba uchun have + V3.'],
  ],
};
