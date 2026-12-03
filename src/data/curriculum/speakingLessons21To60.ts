import type { ListenContent, SpeakingContent } from '../../types/lesson';

export const SPEAKING_CONTENT_21_60: Record<
  string,
  SpeakingContent & { listening: ListenContent }
> = {
  'en-a1-u1-passive-present-past': {
    objective: 'Biror mahsulot qayerda ishlab chiqarilishi va bino qachon qurilganini ayting.',
    phrases: ['It is made…', 'It was built…', 'They are grown…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Where is this tea grown?\nB: It is grown in India.\nA: And when was this café built?\nB: It was built in 2010. The windows were replaced last year.',
      transcript:
        'A: Where is this tea grown?\nB: It is grown in India.\nA: And when was this café built?\nB: It was built in 2010. The windows were replaced last year.',
      translation:
        'A: Bu choy qayerda yetishtiriladi?\nB: U Hindistonda yetishtiriladi.\nA: Bu kafe qachon qurilgan?\nB: U 2010-yilda qurilgan. Derazalari o‘tgan yili almashtirilgan.',
      exercises: [
        {
          id: 'en-a1-u1-passive-present-past-listen-1',
          type: 'multiple-choice',
          prompt: 'Where is the tea grown?',
          options: ['India', 'China', 'Uzbekistan'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-passive-present-past-listen-2',
          type: 'multiple-choice',
          prompt: 'What was replaced last year?',
          options: ['The roof', 'The windows', 'The doors'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-passive-present-past-speak-1',
        prompt: 'Describe where two things in your home are made.',
        translation: 'Uyingizdagi ikkita narsa qayerda ishlab chiqarilganini ayting.',
        sampleAnswer: 'My phone is made in China. My table is made in Uzbekistan.',
        sampleTranslation:
          'Telefonim Xitoyda ishlab chiqarilgan. Stolim O‘zbekistonda ishlab chiqarilgan.',
      },
      {
        id: 'en-a1-u1-passive-present-past-speak-2',
        prompt: 'Ask when a local building was built.',
        translation: 'Mahalliy bino qachon qurilganini so‘rang.',
        sampleAnswer: 'When was this school built? Was it built in 2000?',
        sampleTranslation: 'Bu maktab qachon qurilgan? 2000-yilda qurilganmi?',
      },
    ],
    ieltsQuestion: 'Are there any old buildings in your hometown?',
    ieltsSample: 'Yes. There is an old school near my home. It was built many years ago.',
    ieltsSampleTranslation: 'Ha. Uyim yaqinida eski maktab bor. U ancha yil oldin qurilgan.',
  },
  'en-a1-u1-passive-continuous-perfect': {
    objective: 'Hozir bajarilayotgan va allaqachon tugallangan ishni majhul nisbatda tasvirlang.',
    phrases: ['It is being…', 'It has been…', 'They have been…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Why is the library closed?\nB: It is being painted.\nA: Has the roof been repaired?\nB: Yes, it has. The new lights have been installed too.',
      transcript:
        'A: Why is the library closed?\nB: It is being painted.\nA: Has the roof been repaired?\nB: Yes, it has. The new lights have been installed too.',
      translation:
        'A: Nega kutubxona yopiq?\nB: U bo‘yalyapti.\nA: Tomi ta’mirlanganmi?\nB: Ha. Yangi chiroqlar ham o‘rnatilgan.',
      exercises: [
        {
          id: 'en-a1-u1-passive-continuous-perfect-listen-1',
          type: 'multiple-choice',
          prompt: 'What is happening now?',
          options: ['Painting', 'Roof repair', 'A lesson'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-passive-continuous-perfect-listen-2',
          type: 'multiple-choice',
          prompt: 'What has been installed?',
          options: ['New windows', 'New lights', 'New doors'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-passive-continuous-perfect-speak-1',
        prompt: 'Describe a repair happening now.',
        translation: 'Hozir bo‘layotgan ta’mirlash ishini ayting.',
        sampleAnswer: 'The road is being repaired. The old pavement has been removed.',
        sampleTranslation: 'Yo‘l ta’mirlanyapti. Eski asfalt qoplamasi olib tashlangan.',
      },
      {
        id: 'en-a1-u1-passive-continuous-perfect-speak-2',
        prompt: 'Ask whether two jobs have been finished.',
        translation: 'Ikki ish bajarilganini so‘rang.',
        sampleAnswer: 'Has the room been cleaned? Have the windows been replaced?',
        sampleTranslation: 'Xona tozalanganmi? Derazalar almashtirilganmi?',
      },
    ],
    ieltsQuestion: 'Has your neighbourhood changed recently?',
    ieltsSample: 'Yes. A new park has been opened, and some roads are being repaired.',
    ieltsSampleTranslation: 'Ha. Yangi bog‘ ochilgan va ayrim yo‘llar ta’mirlanyapti.',
  },
  'en-a1-u1-auxiliary-be-have-do': {
    objective: 'Be, have va do bilan turli zamonlardagi savollarni bering.',
    phrases: ['Are you…?', 'Have you…?', 'Did you…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Are you waiting for Sara?\nB: Yes. Have you seen her?\nA: Yes, I have. She is in the office.\nB: Does she work here every day?\nA: No. She works here on Mondays.',
      transcript:
        'A: Are you waiting for Sara?\nB: Yes. Have you seen her?\nA: Yes, I have. She is in the office.\nB: Does she work here every day?\nA: No. She works here on Mondays.',
      translation:
        'A: Sarani kutyapsizmi?\nB: Ha. Uni ko‘rdingizmi?\nA: Ha. U ofisda.\nB: U har kuni shu yerda ishlaydimi?\nA: Yo‘q. U bu yerda dushanba kunlari ishlaydi.',
      exercises: [
        {
          id: 'en-a1-u1-auxiliary-be-have-do-listen-1',
          type: 'multiple-choice',
          prompt: 'Where is Sara?',
          options: ['At home', 'In the office', 'At the station'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-auxiliary-be-have-do-listen-2',
          type: 'multiple-choice',
          prompt: 'When does Sara work there?',
          options: ['Every day', 'On Fridays', 'On Mondays'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-auxiliary-be-have-do-speak-1',
        prompt: 'Ask one question with are, one with have and one with do.',
        translation: 'Are, have va do bilan bittadan savol bering.',
        sampleAnswer: 'Are you studying? Have you finished your homework? Do you study every day?',
        sampleTranslation: 'O‘qiyapsizmi? Uy vazifangizni tugatdingizmi? Har kuni o‘qiysizmi?',
      },
      {
        id: 'en-a1-u1-auxiliary-be-have-do-speak-2',
        prompt: 'Tell me what you are doing and what you did yesterday.',
        translation: 'Hozir nima qilayotganingizni va kecha nima qilganingizni ayting.',
        sampleAnswer: 'I am studying English. I visited a friend yesterday.',
        sampleTranslation: 'Men ingliz tilini o‘rganyapman. Kecha do‘stimnikiga bordim.',
      },
    ],
    ieltsQuestion: 'Do you study every day?',
    ieltsSample: 'Yes, I do. I usually study after dinner, but today I am studying earlier.',
    ieltsSampleTranslation:
      'Ha. Odatda kechki ovqatdan keyin o‘qiyman, lekin bugun ertaroq o‘qiyapman.',
  },
  'en-a1-u1-regular-irregular-verbs': {
    objective: 'Muntazam va noto‘g‘ri fe’llar bilan o‘tgan ish va hozirgi natijani ayting.',
    phrases: ['I went…', 'I have seen…', 'She worked…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What did you do yesterday?\nB: I went to the museum and saw an exhibition.\nA: Have you written about it?\nB: Yes. I have written a short report. My teacher has read it.',
      transcript:
        'A: What did you do yesterday?\nB: I went to the museum and saw an exhibition.\nA: Have you written about it?\nB: Yes. I have written a short report. My teacher has read it.',
      translation:
        'A: Kecha nima qildingiz?\nB: Muzeyga bordim va ko‘rgazmani ko‘rdim.\nA: U haqida yozdingizmi?\nB: Ha. Qisqa hisobot yozdim. O‘qituvchim uni o‘qib chiqdi.',
      exercises: [
        {
          id: 'en-a1-u1-regular-irregular-verbs-listen-1',
          type: 'multiple-choice',
          prompt: 'Where did speaker B go?',
          options: ['The museum', 'The library', 'The cinema'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-regular-irregular-verbs-listen-2',
          type: 'multiple-choice',
          prompt: 'What has the teacher done?',
          options: ['Written a report', 'Read the report', 'Visited the museum'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-regular-irregular-verbs-speak-1',
        prompt: 'Tell me about yesterday using went, saw and bought.',
        translation: 'Went, saw va bought bilan kechagi kuningizni ayting.',
        sampleAnswer: 'I went to a shop. I saw a useful dictionary and bought it.',
        sampleTranslation: 'Do‘konga bordim. Foydali lug‘at ko‘rdim va uni sotib oldim.',
      },
      {
        id: 'en-a1-u1-regular-irregular-verbs-speak-2',
        prompt: 'Say one thing you have done using written or read.',
        translation: 'Written yoki read bilan bajargan ishingizni ayting.',
        sampleAnswer: 'I have read a short story and written a summary.',
        sampleTranslation: 'Qisqa hikoya o‘qidim va mazmunini qisqacha yozdim.',
      },
    ],
    ieltsQuestion: 'Do you enjoy visiting museums?',
    ieltsSample: 'Yes. I went to a local museum last month and saw an interesting exhibition.',
    ieltsSampleTranslation:
      'Ha. O‘tgan oy mahalliy muzeyga bordim va qiziqarli ko‘rgazmani ko‘rdim.',
  },
  'en-a1-u1-used-to': {
    objective: 'Bolalikdagi odatingizni hozirgi hayotingiz bilan solishtiring.',
    phrases: ['I used to…', 'I didn’t use to…', 'Did you use to…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Did you use to walk to school?\nB: Yes, I did. I used to walk with my brother.\nA: Do you still walk everywhere?\nB: No. Now I usually take the bus. I didn’t use to live so far from town.',
      transcript:
        'A: Did you use to walk to school?\nB: Yes, I did. I used to walk with my brother.\nA: Do you still walk everywhere?\nB: No. Now I usually take the bus. I didn’t use to live so far from town.',
      translation:
        'A: Ilgari maktabga piyoda borarmidingiz?\nB: Ha. Akam bilan piyoda borardim.\nA: Hali ham hamma joyga piyoda borasizmi?\nB: Yo‘q. Hozir odatda avtobusda boraman. Ilgari shahardan bunchalik uzoqda yashamasdim.',
      exercises: [
        {
          id: 'en-a1-u1-used-to-listen-1',
          type: 'multiple-choice',
          prompt: 'Who walked with speaker B?',
          options: ['A teacher', 'A friend', 'A brother'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-used-to-listen-2',
          type: 'multiple-choice',
          prompt: 'How does speaker B usually travel now?',
          options: ['By bus', 'On foot', 'By bicycle'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-used-to-speak-1',
        prompt: 'What did you use to do after school?',
        translation: 'Ilgari maktabdan keyin nima qilardingiz?',
        sampleAnswer: 'I used to play football with my friends. Now I usually study after class.',
        sampleTranslation:
          'Do‘stlarim bilan futbol o‘ynardim. Hozir darsdan keyin odatda o‘qiyman.',
      },
      {
        id: 'en-a1-u1-used-to-speak-2',
        prompt: 'Ask about a childhood habit.',
        translation: 'Bolalikdagi odat haqida savol bering.',
        sampleAnswer: 'Did you use to read stories before bed?',
        sampleTranslation: 'Ilgari uxlashdan oldin hikoya o‘qirmidingiz?',
      },
    ],
    ieltsQuestion: 'Have your hobbies changed since childhood?',
    ieltsSample:
      'Yes. I used to play outside every day. Now I prefer reading and learning languages.',
    ieltsSampleTranslation:
      'Ha. Ilgari har kuni tashqarida o‘ynardim. Hozir kitob o‘qish va til o‘rganishni afzal ko‘raman.',
  },
  'en-a1-u1-future-arrangements': {
    objective: 'Oldindan kelishilgan uchrashuv va rejalarni ayting.',
    phrases: ['I’m meeting…', 'We’re leaving…', 'What are you doing…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What are you doing on Saturday?\nB: I am meeting my cousin at ten. We booked a table at the café.\nA: Are you coming to the concert in the evening?\nB: Yes. We are taking the six o’clock bus.',
      transcript:
        'A: What are you doing on Saturday?\nB: I am meeting my cousin at ten. We booked a table at the café.\nA: Are you coming to the concert in the evening?\nB: Yes. We are taking the six o’clock bus.',
      translation:
        'A: Shanba kuni nima qilmoqchisiz?\nB: Soat o‘nda amakivachcham bilan uchrashyapman. Kafeda stol band qildik.\nA: Kechqurun konsertga kelyapsizmi?\nB: Ha. Soat oltidagi avtobusda boryapmiz.',
      exercises: [
        {
          id: 'en-a1-u1-future-arrangements-listen-1',
          type: 'multiple-choice',
          prompt: 'When is the café meeting?',
          options: ['At six', 'At ten', 'At twelve'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-future-arrangements-listen-2',
          type: 'multiple-choice',
          prompt: 'How are they going to the concert?',
          options: ['By taxi', 'On foot', 'By bus'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-future-arrangements-speak-1',
        prompt: 'Describe a meeting you have arranged.',
        translation: 'Kelishib qo‘ygan uchrashuvingizni ayting.',
        sampleAnswer:
          'I am meeting my friend tomorrow at five. We are having coffee near the station.',
        sampleTranslation:
          'Ertaga soat beshda do‘stim bilan uchrashyapman. Bekat yaqinida kofe ichamiz.',
      },
      {
        id: 'en-a1-u1-future-arrangements-speak-2',
        prompt: 'Ask me about my plans for Friday.',
        translation: 'Juma kunidagi rejalarimni so‘rang.',
        sampleAnswer: 'What are you doing on Friday? Are you meeting anyone?',
        sampleTranslation: 'Juma kuni nima qilyapsiz? Kim bilandir uchrashyapsizmi?',
      },
    ],
    ieltsQuestion: 'Do you have any plans for this weekend?',
    ieltsSample:
      'Yes. I am visiting my cousins on Saturday. We have arranged to have lunch together.',
    ieltsSampleTranslation:
      'Ha. Shanba kuni qarindoshlarimnikiga boryapman. Birga tushlik qilishga kelishdik.',
  },
  'en-a1-u1-going-to': {
    objective: 'Niyatingizni va ko‘rinib turgan belgiga asoslangan taxminni ayting.',
    phrases: ['I’m going to…', 'She’s going to…', 'Look! It’s going to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What are you going to do this summer?\nB: I am going to learn to drive. I have chosen a driving school.\nA: Good idea. Look at those dark clouds.\nB: It is going to rain. Let’s go inside.',
      transcript:
        'A: What are you going to do this summer?\nB: I am going to learn to drive. I have chosen a driving school.\nA: Good idea. Look at those dark clouds.\nB: It is going to rain. Let’s go inside.',
      translation:
        'A: Bu yoz nima qilmoqchisiz?\nB: Mashina haydashni o‘rganmoqchiman. Haydovchilik maktabini tanladim.\nA: Yaxshi fikr. Anavi qora bulutlarga qarang.\nB: Yomg‘ir yog‘adiganga o‘xshaydi. Ichkariga kiraylik.',
      exercises: [
        {
          id: 'en-a1-u1-going-to-listen-1',
          type: 'multiple-choice',
          prompt: 'What does speaker B plan to learn?',
          options: ['Cooking', 'Driving', 'Swimming'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-going-to-listen-2',
          type: 'multiple-choice',
          prompt: 'What suggests rain?',
          options: ['Dark clouds', 'A wet floor', 'A weather app'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-going-to-speak-1',
        prompt: 'What are you going to learn next month?',
        translation: 'Keyingi oy nima o‘rganmoqchisiz?',
        sampleAnswer:
          'I am going to learn more English phrases. I am going to practise every evening.',
        sampleTranslation:
          'Ko‘proq inglizcha birikma o‘rganmoqchiman. Har kechqurun mashq qilmoqchiman.',
      },
      {
        id: 'en-a1-u1-going-to-speak-2',
        prompt: 'Make a prediction about dark clouds.',
        translation: 'Qora bulutlarga qarab taxmin ayting.',
        sampleAnswer: 'Look at the dark clouds. It is going to rain.',
        sampleTranslation: 'Qora bulutlarga qarang. Yomg‘ir yog‘adiganga o‘xshaydi.',
      },
    ],
    ieltsQuestion: 'What would you like to learn in the future?',
    ieltsSample: 'I am going to learn to drive because it will help me travel independently.',
    ieltsSampleTranslation:
      'Mashina haydashni o‘rganmoqchiman, chunki bu mustaqil sayohat qilishimga yordam beradi.',
  },
  'en-a1-u1-will-decisions-offers': {
    objective: 'Gapirayotgan paytda qaror qiling va yordam taklif qiling.',
    phrases: ['I’ll…', 'Shall I…?', 'Shall we…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: These bags are heavy.\nB: I’ll carry one for you.\nA: Thank you. Shall we take the bus?\nB: Yes. I’ll check the timetable now.',
      transcript:
        'A: These bags are heavy.\nB: I’ll carry one for you.\nA: Thank you. Shall we take the bus?\nB: Yes. I’ll check the timetable now.',
      translation:
        'A: Bu sumkalar og‘ir.\nB: Bittasini ko‘tarib beraman.\nA: Rahmat. Avtobusda boraylikmi?\nB: Ha. Hozir jadvalni tekshiraman.',
      exercises: [
        {
          id: 'en-a1-u1-will-decisions-offers-listen-1',
          type: 'multiple-choice',
          prompt: 'What help is offered?',
          options: ['Carrying a bag', 'Buying a bag', 'Calling a taxi'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-will-decisions-offers-listen-2',
          type: 'multiple-choice',
          prompt: 'What will speaker B check?',
          options: ['The price', 'The timetable', 'The weather'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-will-decisions-offers-speak-1',
        prompt: 'Offer to help someone with heavy bags.',
        translation: 'Og‘ir sumkali odamga yordam taklif qiling.',
        sampleAnswer: 'Shall I help you? I’ll carry this bag.',
        sampleTranslation: 'Yordam beraymi? Mana bu sumkani ko‘taraman.',
      },
      {
        id: 'en-a1-u1-will-decisions-offers-speak-2',
        prompt: 'Suggest an activity using shall we.',
        translation: 'Shall we bilan birgalikdagi ishni taklif qiling.',
        sampleAnswer: 'Shall we go for a walk? Shall we take the bus?',
        sampleTranslation: 'Sayrga chiqaylikmi? Avtobusda boraylikmi?',
      },
    ],
    ieltsQuestion: 'Do you enjoy helping other people?',
    ieltsSample:
      'Yes. If a friend has a problem, I will offer to help. Small acts of help are important to me.',
    ieltsSampleTranslation:
      'Ha. Do‘stimda muammo bo‘lsa, yordam taklif qilaman. Kichik yordamlar men uchun muhim.',
  },
  'en-a1-u1-will-predictions': {
    objective: 'Kelajak haqida fikr va taxminingizni sabab bilan ayting.',
    phrases: ['I think … will…', 'I don’t think … will…', 'It won’t…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Do you think the town will change?\nB: Yes. I think there will be more buses.\nA: Will people use cars less?\nB: I hope so. I don’t think the roads will be as busy.',
      transcript:
        'A: Do you think the town will change?\nB: Yes. I think there will be more buses.\nA: Will people use cars less?\nB: I hope so. I don’t think the roads will be as busy.',
      translation:
        'A: Shahar o‘zgaradi deb o‘ylaysizmi?\nB: Ha. Menimcha, avtobuslar ko‘payadi.\nA: Odamlar mashinadan kamroq foydalanadimi?\nB: Umid qilaman. Menimcha, yo‘llar hozirgidek gavjum bo‘lmaydi.',
      exercises: [
        {
          id: 'en-a1-u1-will-predictions-listen-1',
          type: 'multiple-choice',
          prompt: 'What does speaker B predict?',
          options: ['Fewer buses', 'More buses', 'More schools'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-will-predictions-listen-2',
          type: 'multiple-choice',
          prompt: 'What does speaker B hope about roads?',
          options: ['They will be quieter', 'They will close', 'They will be longer'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-will-predictions-speak-1',
        prompt: 'Make a prediction about your town.',
        translation: 'Shahringiz haqida kelajak taxminini ayting.',
        sampleAnswer: 'I think my town will have more parks. More people will spend time outside.',
        sampleTranslation:
          'Menimcha, shahrimda bog‘lar ko‘payadi. Ko‘proq odam tashqarida vaqt o‘tkazadi.',
      },
      {
        id: 'en-a1-u1-will-predictions-speak-2',
        prompt: 'Say something you don’t think will happen next year.',
        translation: 'Keyingi yil sodir bo‘lmaydi deb o‘ylagan narsangizni ayting.',
        sampleAnswer: 'I don’t think I will move house next year. I like my neighbourhood.',
        sampleTranslation: 'Menimcha, keyingi yil boshqa uyga ko‘chmayman. Mahallam menga yoqadi.',
      },
    ],
    ieltsQuestion: 'Do you think you will live in the same place in the future?',
    ieltsSample: 'I think I will stay here for a few years because my family lives nearby.',
    ieltsSampleTranslation:
      'Oilam yaqin joyda yashagani uchun yana bir necha yil shu yerda qolaman deb o‘ylayman.',
  },
  'en-a1-u1-might': {
    objective: 'Aniq bo‘lmagan rejalarni va ehtimollarni ayting.',
    phrases: ['I might…', 'I might not…', 'I’m not sure yet.'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Are you coming to the picnic?\nB: I might come, but I am not sure yet.\nA: Why?\nB: I might have to work. If I finish early, I can join you.\nA: We might stay until six.',
      transcript:
        'A: Are you coming to the picnic?\nB: I might come, but I am not sure yet.\nA: Why?\nB: I might have to work. If I finish early, I can join you.\nA: We might stay until six.',
      translation:
        'A: Sayrga kelyapsizmi?\nB: Kelishim mumkin, lekin hali aniq emas.\nA: Nega?\nB: Ishlashimga to‘g‘ri kelishi mumkin. Erta tugatsam, qo‘shila olaman.\nA: Soat oltigacha qolishimiz mumkin.',
      exercises: [
        {
          id: 'en-a1-u1-might-listen-1',
          type: 'multiple-choice',
          prompt: 'Is speaker B certain about coming?',
          options: ['Yes', 'No', 'The picnic is cancelled'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-might-listen-2',
          type: 'multiple-choice',
          prompt: 'Why might speaker B be busy?',
          options: ['An exam', 'A holiday', 'Work'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-might-speak-1',
        prompt: 'Describe two possible plans for your weekend.',
        translation: 'Dam olish kunlari uchun ikkita mumkin bo‘lgan rejangizni ayting.',
        sampleAnswer: 'I might visit my cousins. I might also go to the park.',
        sampleTranslation: 'Qarindoshlarimnikiga borishim mumkin. Bog‘ga ham borishim mumkin.',
      },
      {
        id: 'en-a1-u1-might-speak-2',
        prompt: 'Explain why a plan is not certain.',
        translation: 'Rejangiz nega aniq emasligini tushuntiring.',
        sampleAnswer: 'I might not go out because I might have homework.',
        sampleTranslation: 'Tashqariga chiqmasligim mumkin, chunki uy vazifam bo‘lishi mumkin.',
      },
    ],
    ieltsQuestion: 'What might you do next weekend?',
    ieltsSample: 'I might visit a museum with a friend. We haven’t decided yet.',
    ieltsSampleTranslation: 'Do‘stim bilan muzeyga borishim mumkin. Hali qaror qilmadik.',
  },
  'en-a1-u1-can-could': {
    objective: 'Hozirgi va bolalikdagi qobiliyatingizni solishtiring.',
    phrases: ['I can…', 'I couldn’t…', 'Can you…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Can you swim?\nB: Yes, I can. But I couldn’t swim when I was five.\nA: Could you ride a bike then?\nB: Yes. My father taught me. Now I can cycle to work.',
      transcript:
        'A: Can you swim?\nB: Yes, I can. But I couldn’t swim when I was five.\nA: Could you ride a bike then?\nB: Yes. My father taught me. Now I can cycle to work.',
      translation:
        'A: Suza olasizmi?\nB: Ha. Lekin besh yoshimda suza olmasdim.\nA: O‘shanda velosiped mina olarmidingiz?\nB: Ha. Otam o‘rgatgan. Hozir ishga velosipedda bora olaman.',
      exercises: [
        {
          id: 'en-a1-u1-can-could-listen-1',
          type: 'multiple-choice',
          prompt: 'What could speaker B not do at five?',
          options: ['Swim', 'Ride a bike', 'Read'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-can-could-listen-2',
          type: 'multiple-choice',
          prompt: 'Who taught speaker B to ride a bike?',
          options: ['A friend', 'A father', 'A teacher'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-can-could-speak-1',
        prompt: 'Name two things you can do well.',
        translation: 'Yaxshi qila oladigan ikkita ishingizni ayting.',
        sampleAnswer: 'I can cook simple meals. I can also speak some English.',
        sampleTranslation: 'Oddiy taomlarni pishira olaman. Biroz inglizcha ham gapira olaman.',
      },
      {
        id: 'en-a1-u1-can-could-speak-2',
        prompt: 'Compare what you can do now with what you could do as a child.',
        translation: 'Hozirgi va bolalikdagi qobiliyatingizni solishtiring.',
        sampleAnswer: 'I can swim now, but I couldn’t swim when I was five.',
        sampleTranslation: 'Hozir suza olaman, lekin besh yoshimda suza olmasdim.',
      },
    ],
    ieltsQuestion: 'What skill would you like to improve?',
    ieltsSample: 'I can speak some English, but I would like to speak more confidently.',
    ieltsSampleTranslation:
      'Biroz inglizcha gapira olaman, lekin ishonchliroq gapirishni xohlayman.',
  },
  'en-a1-u1-must-mustnt-neednt': {
    objective: 'Qoidalar, taqiqlar va qilish shart bo‘lmagan ishlarni farqlang.',
    phrases: ['You must…', 'You mustn’t…', 'You needn’t…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What are the rules in this lab?\nB: You must wear safety glasses. You mustn’t eat here.\nA: Do I need to bring a coat?\nB: You needn’t bring one. We have clean coats for visitors.',
      transcript:
        'A: What are the rules in this lab?\nB: You must wear safety glasses. You mustn’t eat here.\nA: Do I need to bring a coat?\nB: You needn’t bring one. We have clean coats for visitors.',
      translation:
        'A: Bu laboratoriyada qanday qoidalar bor?\nB: Himoya ko‘zoynagi taqishingiz shart. Bu yerda ovqat yeyish taqiqlangan.\nA: Xalat olib kelishim kerakmi?\nB: Olib kelishingiz shart emas. Tashrif buyuruvchilar uchun toza xalatlarimiz bor.',
      exercises: [
        {
          id: 'en-a1-u1-must-mustnt-neednt-listen-1',
          type: 'multiple-choice',
          prompt: 'What must visitors wear?',
          options: ['A hat', 'Safety glasses', 'A scarf'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-must-mustnt-neednt-listen-2',
          type: 'multiple-choice',
          prompt: 'What is not necessary?',
          options: ['Wearing glasses', 'Following rules', 'Bringing a coat'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-must-mustnt-neednt-speak-1',
        prompt: 'Give one rule and one prohibition for a library.',
        translation: 'Kutubxona uchun bitta qoida va bitta taqiq ayting.',
        sampleAnswer: 'You must keep quiet. You mustn’t eat near the books.',
        sampleTranslation:
          'Tinchlikni saqlashingiz shart. Kitoblar yonida ovqat yeyish mumkin emas.',
      },
      {
        id: 'en-a1-u1-must-mustnt-neednt-speak-2',
        prompt: 'Tell a guest something they needn’t bring.',
        translation: 'Mehmonga olib kelishi shart bo‘lmagan narsani ayting.',
        sampleAnswer: 'You needn’t bring food. We have enough for everyone.',
        sampleTranslation: 'Ovqat olib kelishingiz shart emas. Hamma uchun yetarli ovqatimiz bor.',
      },
    ],
    ieltsQuestion: 'Are there any rules at your school or workplace?',
    ieltsSample: 'Yes. We must arrive on time, and we mustn’t use our phones during lessons.',
    ieltsSampleTranslation:
      'Ha. Vaqtida kelishimiz shart va dars vaqtida telefon ishlatishimiz mumkin emas.',
  },
  'en-a1-u1-should': {
    objective: 'Oddiy muammoga maslahat bering va sababini tushuntiring.',
    phrases: ['You should…', 'You shouldn’t…', 'Should I…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: I feel tired in the morning.\nB: You should go to bed earlier.\nA: Should I stop drinking coffee at night?\nB: Yes. You shouldn’t drink it late. A short walk might help too.',
      transcript:
        'A: I feel tired in the morning.\nB: You should go to bed earlier.\nA: Should I stop drinking coffee at night?\nB: Yes. You shouldn’t drink it late. A short walk might help too.',
      translation:
        'A: Ertalab o‘zimni charchagan his qilaman.\nB: Ertaroq uxlashingiz kerak.\nA: Kechasi kofe ichishni to‘xtatishim kerakmi?\nB: Ha. Uni kech ichmaganingiz ma’qul. Qisqa sayr ham yordam berishi mumkin.',
      exercises: [
        {
          id: 'en-a1-u1-should-listen-1',
          type: 'multiple-choice',
          prompt: 'What problem does speaker A have?',
          options: ['Feeling tired', 'Losing a key', 'Being late'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-should-listen-2',
          type: 'multiple-choice',
          prompt: 'What should speaker A do earlier?',
          options: ['Work', 'Go to bed', 'Have lunch'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-should-speak-1',
        prompt: 'Give advice to a friend who wants to learn English.',
        translation: 'Ingliz tilini o‘rganmoqchi bo‘lgan do‘stga maslahat bering.',
        sampleAnswer: 'You should practise every day. You shouldn’t be afraid of mistakes.',
        sampleTranslation: 'Har kuni mashq qilishingiz kerak. Xatolardan qo‘rqmasligingiz kerak.',
      },
      {
        id: 'en-a1-u1-should-speak-2',
        prompt: 'Ask for advice about studying.',
        translation: 'O‘qish haqida maslahat so‘rang.',
        sampleAnswer: 'Should I study in the morning? Should I practise with a friend?',
        sampleTranslation: 'Ertalab o‘qishim kerakmi? Do‘st bilan mashq qilishim kerakmi?',
      },
    ],
    ieltsQuestion: 'What advice would you give someone learning a language?',
    ieltsSample:
      'They should practise a little every day because regular practice helps them remember.',
    ieltsSampleTranslation:
      'Har kuni ozroq mashq qilishlari kerak, chunki muntazam mashq eslab qolishga yordam beradi.',
  },
  'en-a1-u1-have-to': {
    objective: 'Kundalik majburiyatlar va qilish shart bo‘lmagan ishlarni ayting.',
    phrases: ['I have to…', 'She has to…', 'I don’t have to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Do you have to wear a uniform at work?\nB: Yes, I do. I also have to start at eight.\nA: Do you have to work on Sundays?\nB: No, I don’t. Last Sunday I had to help a friend, though.',
      transcript:
        'A: Do you have to wear a uniform at work?\nB: Yes, I do. I also have to start at eight.\nA: Do you have to work on Sundays?\nB: No, I don’t. Last Sunday I had to help a friend, though.',
      translation:
        'A: Ishda forma kiyishingiz shartmi?\nB: Ha. Ishni soat sakkizda boshlashim ham kerak.\nA: Yakshanba kunlari ishlashingiz shartmi?\nB: Yo‘q. Lekin o‘tgan yakshanba bir do‘stimga yordam berishimga to‘g‘ri keldi.',
      exercises: [
        {
          id: 'en-a1-u1-have-to-listen-1',
          type: 'multiple-choice',
          prompt: 'When does speaker B start work?',
          options: ['At nine', 'At eight', 'At seven'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-have-to-listen-2',
          type: 'multiple-choice',
          prompt: 'What happened last Sunday?',
          options: ['A friend needed help', 'There was work', 'There was an exam'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-have-to-speak-1',
        prompt: 'Tell me two things you have to do every day.',
        translation: 'Har kuni qilishingiz kerak bo‘lgan ikkita ishni ayting.',
        sampleAnswer: 'I have to go to class. I also have to help at home.',
        sampleTranslation: 'Darsga borishim kerak. Uyda ham yordam berishim kerak.',
      },
      {
        id: 'en-a1-u1-have-to-speak-2',
        prompt: 'Say something you had to do yesterday.',
        translation: 'Kecha qilishga to‘g‘ri kelgan ishingizni ayting.',
        sampleAnswer: 'I had to finish a report. I didn’t have to go to the office.',
        sampleTranslation: 'Hisobotni tugatishim kerak edi. Ofisga borishim shart emas edi.',
      },
    ],
    ieltsQuestion: 'What responsibilities do you have at home?',
    ieltsSample:
      'I have to keep my room tidy and help with cooking. I don’t have to cook every day.',
    ieltsSampleTranslation:
      'Xonamni ozoda tutishim va ovqat tayyorlashda yordam berishim kerak. Har kuni ovqat pishirishim shart emas.',
  },
  'en-a1-u1-would-like': {
    objective: 'Muloyim taklif qiling va istagingizni ayting.',
    phrases: ['Would you like…?', 'I’d like…', 'I’d like to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Would you like some tea?\nB: Yes, please. I’d like a cup of green tea.\nA: Would you like to sit outside?\nB: No, thank you. I’d like to sit near the window.',
      transcript:
        'A: Would you like some tea?\nB: Yes, please. I’d like a cup of green tea.\nA: Would you like to sit outside?\nB: No, thank you. I’d like to sit near the window.',
      translation:
        'A: Choy ichasizmi?\nB: Ha, iltimos. Bir piyola ko‘k choy xohlayman.\nA: Tashqarida o‘tirishni xohlaysizmi?\nB: Yo‘q, rahmat. Deraza yonida o‘tirishni xohlayman.',
      exercises: [
        {
          id: 'en-a1-u1-would-like-listen-1',
          type: 'multiple-choice',
          prompt: 'What drink does speaker B want?',
          options: ['Coffee', 'Black tea', 'Green tea'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-would-like-listen-2',
          type: 'multiple-choice',
          prompt: 'Where would speaker B like to sit?',
          options: ['Near the window', 'Outside', 'Near the door'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-would-like-speak-1',
        prompt: 'Offer a guest a drink and somewhere to sit.',
        translation: 'Mehmonga ichimlik va o‘tirish joyini taklif qiling.',
        sampleAnswer: 'Would you like some tea? Would you like to sit here?',
        sampleTranslation: 'Choy ichasizmi? Bu yerga o‘tirishni xohlaysizmi?',
      },
      {
        id: 'en-a1-u1-would-like-speak-2',
        prompt: 'Say one thing you would like and one thing you would like to do.',
        translation: 'Xohlagan bir narsangiz va qilmoqchi bo‘lgan bir ishingizni ayting.',
        sampleAnswer: 'I’d like a new book. I’d like to visit Bukhara.',
        sampleTranslation: 'Yangi kitob xohlayman. Buxoroga borishni xohlayman.',
      },
    ],
    ieltsQuestion: 'Is there a place you would like to visit?',
    ieltsSample: 'I’d like to visit Bukhara because I enjoy learning about old buildings.',
    ieltsSampleTranslation:
      'Buxoroga borishni xohlayman, chunki qadimiy binolar haqida o‘rganishni yoqtiraman.',
  },
  'en-a1-u1-egi-36': {
    objective: 'Uy va mahalladagi narsalar sonini ayting.',
    phrases: ['There is…', 'There are…', 'Is there…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Is there a park near your home?\nB: Yes. There is a small park and two cafés.\nA: Are there any shops?\nB: Yes, there are three. There isn’t a bank, though.',
      transcript:
        'A: Is there a park near your home?\nB: Yes. There is a small park and two cafés.\nA: Are there any shops?\nB: Yes, there are three. There isn’t a bank, though.',
      translation:
        'A: Uyingiz yaqinida bog‘ bormi?\nB: Ha. Kichik bog‘ va ikkita kafe bor.\nA: Do‘konlar bormi?\nB: Ha, uchta bor. Lekin bank yo‘q.',
      exercises: [
        {
          id: 'en-a1-u1-egi-36-listen-1',
          type: 'multiple-choice',
          prompt: 'How many cafés are there?',
          options: ['One', 'Two', 'Three'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-36-listen-2',
          type: 'multiple-choice',
          prompt: 'What is not in the area?',
          options: ['A park', 'A shop', 'A bank'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-36-speak-1',
        prompt: 'Describe the room you are in using there is and there are.',
        translation: 'Xonangizni there is va there are bilan tasvirlang.',
        sampleAnswer: 'There is a desk. There are two chairs and some books.',
        sampleTranslation: 'Stol bor. Ikkita stul va bir nechta kitob bor.',
      },
      {
        id: 'en-a1-u1-egi-36-speak-2',
        prompt: 'Ask about facilities near my home.',
        translation: 'Uyim yaqinidagi qulayliklar haqida so‘rang.',
        sampleAnswer: 'Is there a park? Are there any shops?',
        sampleTranslation: 'Bog‘ bormi? Do‘konlar bormi?',
      },
    ],
    ieltsQuestion: 'What facilities are there near your home?',
    ieltsSample: 'There is a park and a supermarket. There are also several small shops.',
    ieltsSampleTranslation: 'Bog‘ va supermarket bor. Bir nechta kichik do‘kon ham bor.',
  },
  'en-a1-u1-egi-37': {
    objective: 'Mahallangizdagi oldingi holat, yangi o‘zgarish va kelajak imkoniyatini ayting.',
    phrases: ['There was…', 'There have been…', 'There will be…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Was there a park here before?\nB: No. There was an old factory.\nA: There have been a lot of changes.\nB: Yes. Next year there will be a new bus stop too.',
      transcript:
        'A: Was there a park here before?\nB: No. There was an old factory.\nA: There have been a lot of changes.\nB: Yes. Next year there will be a new bus stop too.',
      translation:
        'A: Ilgari bu yerda bog‘ bormidi?\nB: Yo‘q. Eski zavod bor edi.\nA: Ko‘p o‘zgarish bo‘libdi.\nB: Ha. Keyingi yil yangi avtobus bekati ham bo‘ladi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-37-listen-1',
          type: 'multiple-choice',
          prompt: 'What was there before?',
          options: ['A school', 'A factory', 'A park'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-37-listen-2',
          type: 'multiple-choice',
          prompt: 'What will there be next year?',
          options: ['A new bus stop', 'A new factory', 'A new hospital'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-37-speak-1',
        prompt: 'Describe a change in your neighbourhood.',
        translation: 'Mahallangizdagi o‘zgarishni ayting.',
        sampleAnswer: 'There was a small shop here. Now there is a supermarket.',
        sampleTranslation: 'Bu yerda kichik do‘kon bor edi. Hozir supermarket bor.',
      },
      {
        id: 'en-a1-u1-egi-37-speak-2',
        prompt: 'Predict a new facility using there will be.',
        translation: 'There will be bilan yangi qulaylikni taxmin qiling.',
        sampleAnswer: 'There will be a new park next year. There will be more trees.',
        sampleTranslation: 'Keyingi yil yangi bog‘ bo‘ladi. Daraxtlar ko‘payadi.',
      },
    ],
    ieltsQuestion: 'Has your neighbourhood changed in recent years?',
    ieltsSample:
      'Yes. There have been several changes. There was an old car park, but now there is a garden.',
    ieltsSampleTranslation:
      'Ha. Bir nechta o‘zgarish bo‘ldi. Eski mashina turargohi bor edi, hozir bog‘ bor.',
  },
  'en-a1-u1-egi-38': {
    objective: 'Ob-havo, vaqt va masofa haqida it bilan gapiring.',
    phrases: ['It is…', 'It takes…', 'It is … kilometres…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What’s the weather like today?\nB: It is cold, but it isn’t raining.\nA: Is it far to the station?\nB: No. It is about one kilometre. It takes ten minutes to walk there.',
      transcript:
        'A: What’s the weather like today?\nB: It is cold, but it isn’t raining.\nA: Is it far to the station?\nB: No. It is about one kilometre. It takes ten minutes to walk there.',
      translation:
        'A: Bugun ob-havo qanday?\nB: Sovuq, lekin yomg‘ir yog‘mayapti.\nA: Vokzalgacha uzoqmi?\nB: Yo‘q. Taxminan bir kilometr. Piyoda borishga o‘n daqiqa ketadi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-38-listen-1',
          type: 'multiple-choice',
          prompt: 'What is the weather like?',
          options: ['Warm', 'Cold', 'Rainy'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-38-listen-2',
          type: 'multiple-choice',
          prompt: 'How long is the walk?',
          options: ['Ten minutes', 'One hour', 'Thirty minutes'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-38-speak-1',
        prompt: 'Describe today’s weather and the time.',
        translation: 'Bugungi ob-havo va vaqtni ayting.',
        sampleAnswer: 'It is warm today. It is three o’clock in the afternoon.',
        sampleTranslation: 'Bugun iliq. Tushdan keyin soat uch.',
      },
      {
        id: 'en-a1-u1-egi-38-speak-2',
        prompt: 'Describe the distance from your home to school or work.',
        translation: 'Uyingizdan o‘qish yoki ish joyigacha masofani ayting.',
        sampleAnswer:
          'It is two kilometres from my home to school. It takes twenty minutes to walk.',
        sampleTranslation:
          'Uyimdan maktabgacha ikki kilometr. Piyoda borishga yigirma daqiqa ketadi.',
      },
    ],
    ieltsQuestion: 'What is the weather usually like where you live?',
    ieltsSample: 'It is hot in summer and cold in winter. It doesn’t rain much in summer.',
    ieltsSampleTranslation: 'Yozda issiq va qishda sovuq bo‘ladi. Yozda ko‘p yomg‘ir yog‘maydi.',
  },
  'en-a1-u1-egi-39': {
    objective: 'Yordamchi fe’l bilan qisqa javob bering va ikki odamni solishtiring.',
    phrases: ['I do, but she doesn’t.', 'I can, but he can’t.', 'Yes, I have.'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Do you drink coffee?\nB: I do, but my sister doesn’t.\nA: Can she cook?\nB: Yes, she can. I can’t, but I am learning.\nA: Have you tried cooking rice?\nB: Yes, I have.',
      transcript:
        'A: Do you drink coffee?\nB: I do, but my sister doesn’t.\nA: Can she cook?\nB: Yes, she can. I can’t, but I am learning.\nA: Have you tried cooking rice?\nB: Yes, I have.',
      translation:
        'A: Kofe ichasizmi?\nB: Men ichaman, lekin singlim ichmaydi.\nA: U ovqat pishira oladimi?\nB: Ha. Men pishira olmayman, lekin o‘rganyapman.\nA: Guruch pishirib ko‘rdingizmi?\nB: Ha.',
      exercises: [
        {
          id: 'en-a1-u1-egi-39-listen-1',
          type: 'multiple-choice',
          prompt: 'Who does not drink coffee?',
          options: ['Speaker A', 'Speaker B', 'The sister'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-39-listen-2',
          type: 'multiple-choice',
          prompt: 'Who can cook?',
          options: ['The sister', 'Speaker B', 'Neither speaker'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-39-speak-1',
        prompt: 'Compare yourself and a friend using do and don’t.',
        translation: 'Do va don’t bilan o‘zingizni do‘stingizga solishtiring.',
        sampleAnswer: 'I like football, but my friend doesn’t. She likes tennis.',
        sampleTranslation:
          'Men futbolni yoqtiraman, do‘stim esa yoqtirmaydi. U tennisni yoqtiradi.',
      },
      {
        id: 'en-a1-u1-egi-39-speak-2',
        prompt: 'Answer briefly: Can you cook? Have you tried a new dish?',
        translation: 'Qisqa javob bering: ovqat pishira olasizmi? Yangi taom sinab ko‘rganmisiz?',
        sampleAnswer: 'Yes, I can. Yes, I have.',
        sampleTranslation: 'Ha, pishira olaman. Ha, sinab ko‘rganman.',
      },
    ],
    ieltsQuestion: 'Do you and your friends have similar interests?',
    ieltsSample:
      'We do in some ways. I like reading, and they do too, but I like football and they don’t.',
    ieltsSampleTranslation:
      'Ayrim jihatdan shunday. Men kitob o‘qishni yoqtiraman va ular ham. Lekin men futbolni yoqtiraman, ular esa yoqtirmaydi.',
  },
  'en-a1-u1-egi-40': {
    objective: 'Suhbatdoshga qiziqish bildirib qisqa qayta savol bering.',
    phrases: ['Do you?', 'Have you?', 'Are you?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: I work at the new library.\nB: Do you? I go there every week.\nA: I have met your sister there.\nB: Have you? She is studying for an exam.\nA: I am taking an exam too.\nB: Are you? Good luck!',
      transcript:
        'A: I work at the new library.\nB: Do you? I go there every week.\nA: I have met your sister there.\nB: Have you? She is studying for an exam.\nA: I am taking an exam too.\nB: Are you? Good luck!',
      translation:
        'A: Men yangi kutubxonada ishlayman.\nB: Rostdanmi? Men har hafta u yerga boraman.\nA: U yerda singlingizni uchratganman.\nB: Shundaymi? U imtihonga tayyorlanyapti.\nA: Men ham imtihon topshiryapman.\nB: Shundaymi? Omad!',
      exercises: [
        {
          id: 'en-a1-u1-egi-40-listen-1',
          type: 'multiple-choice',
          prompt: 'Where does speaker A work?',
          options: ['A school', 'A library', 'A shop'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-40-listen-2',
          type: 'multiple-choice',
          prompt: 'What is the sister doing?',
          options: ['Preparing for an exam', 'Looking for work', 'Travelling'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-40-speak-1',
        prompt: 'React to these statements: I work here. I have finished. I am tired.',
        translation: 'Bu gaplarga qayta savol bering: bu yerda ishlayman, tugatdim, charchaganman.',
        sampleAnswer: 'Do you? Have you? Are you?',
        sampleTranslation: 'Rostdanmi? Shundaymi? Shundaymi?',
      },
      {
        id: 'en-a1-u1-egi-40-speak-2',
        prompt: 'Make a short conversation showing interest.',
        translation: 'Qiziqish bildiradigan qisqa suhbat tuzing.',
        sampleAnswer: 'I have visited London. Have you? What did you see?',
        sampleTranslation: 'Londonga borganman. Rostdanmi? Nimalarni ko‘rdingiz?',
      },
    ],
    ieltsQuestion: 'Do you enjoy meeting new people?',
    ieltsSample:
      'Yes. I like asking questions about their work and interests. It helps me keep the conversation going.',
    ieltsSampleTranslation:
      'Ha. Ularning ishi va qiziqishlari haqida savol berishni yoqtiraman. Bu suhbatni davom ettirishga yordam beradi.',
  },
  'en-a1-u1-egi-41': {
    objective: 'Boshqa odamning fikri yoki holatiga qo‘shilishingizni ayting.',
    phrases: ['So do I.', 'Neither do I.', 'Me too.'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: I like walking in the morning.\nB: So do I. It helps me wake up.\nA: I don’t like crowded buses.\nB: Neither do I. My sister doesn’t like them either.',
      transcript:
        'A: I like walking in the morning.\nB: So do I. It helps me wake up.\nA: I don’t like crowded buses.\nB: Neither do I. My sister doesn’t like them either.',
      translation:
        'A: Ertalab piyoda yurishni yoqtiraman.\nB: Men ham. Bu uyg‘onishimga yordam beradi.\nA: Gavjum avtobuslarni yoqtirmayman.\nB: Men ham yoqtirmayman. Singlim ham yoqtirmaydi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-41-listen-1',
          type: 'multiple-choice',
          prompt: 'What do both speakers like?',
          options: ['Walking in the morning', 'Crowded buses', 'Driving'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-41-listen-2',
          type: 'multiple-choice',
          prompt: 'Who dislikes crowded buses?',
          options: ['Only speaker A', 'Both speakers', 'Neither speaker'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-41-speak-1',
        prompt: 'Agree with a friend who likes reading.',
        translation: 'Kitob o‘qishni yoqtiradigan do‘stga qo‘shiling.',
        sampleAnswer: 'I like reading. So do I. I read every evening.',
        sampleTranslation: 'Kitob o‘qishni yoqtiraman. Men ham. Men har kechqurun o‘qiyman.',
      },
      {
        id: 'en-a1-u1-egi-41-speak-2',
        prompt: 'Agree with a negative statement.',
        translation: 'Inkor gapga qo‘shiling.',
        sampleAnswer: 'I don’t like loud music. Neither do I.',
        sampleTranslation: 'Baland musiqani yoqtirmayman. Men ham yoqtirmayman.',
      },
    ],
    ieltsQuestion: 'Do you share any hobbies with your friends?',
    ieltsSample: 'Yes. My friends enjoy walking, and so do I. We often walk together.',
    ieltsSampleTranslation:
      'Ha. Do‘stlarim piyoda yurishni yoqtiradi va men ham. Ko‘pincha birga sayr qilamiz.',
  },
  'en-a1-u1-egi-42': {
    objective: 'Hozirgi va o‘tgan zamonda inkor gaplar bilan holatingizni tushuntiring.',
    phrases: ['I am not…', 'I haven’t…', 'I didn’t…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Are you ready to leave?\nB: No, I am not. I haven’t packed my bag.\nA: Didn’t you pack yesterday?\nB: No, I didn’t. I don’t have much free time this week.',
      transcript:
        'A: Are you ready to leave?\nB: No, I am not. I haven’t packed my bag.\nA: Didn’t you pack yesterday?\nB: No, I didn’t. I don’t have much free time this week.',
      translation:
        'A: Ketishga tayyormisiz?\nB: Yo‘q. Sumkamni hali joylamadim.\nA: Kecha joylamadingizmi?\nB: Yo‘q. Bu hafta bo‘sh vaqtim ko‘p emas.',
      exercises: [
        {
          id: 'en-a1-u1-egi-42-listen-1',
          type: 'multiple-choice',
          prompt: 'What has speaker B not done?',
          options: ['Bought a ticket', 'Packed a bag', 'Called a friend'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-42-listen-2',
          type: 'multiple-choice',
          prompt: 'Why is speaker B busy?',
          options: ['There is little free time', 'The bag is lost', 'The train is late'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-42-speak-1',
        prompt: 'Say three true negative statements about yourself.',
        translation: 'O‘zingiz haqingizda uchta rost inkor gap ayting.',
        sampleAnswer: 'I am not tired. I don’t drink coffee. I didn’t go out yesterday.',
        sampleTranslation: 'Men charchamaganman. Kofe ichmayman. Kecha tashqariga chiqmadim.',
      },
      {
        id: 'en-a1-u1-egi-42-speak-2',
        prompt: 'Tell me about something you haven’t done yet.',
        translation: 'Hali qilmagan ishingizni ayting.',
        sampleAnswer: 'I haven’t finished my homework yet. I can’t go out now.',
        sampleTranslation: 'Uy vazifamni hali tugatmadim. Hozir tashqariga chiqa olmayman.',
      },
    ],
    ieltsQuestion: 'Is there anything you don’t like about your daily routine?',
    ieltsSample: 'I don’t like getting up very early. I am not usually energetic before breakfast.',
    ieltsSampleTranslation:
      'Juda erta turishni yoqtirmayman. Nonushtadan oldin odatda tetik bo‘lmayman.',
  },
  'en-a1-u1-egi-43': {
    objective: 'Savol so‘zi, yordamchi fe’l va egani to‘g‘ri tartibda ishlating.',
    phrases: ['Where do you…?', 'What are you…?', 'When did you…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Where do you study?\nB: At the college near the park.\nA: What are you studying?\nB: English and history.\nA: When did you start?\nB: Last September.',
      transcript:
        'A: Where do you study?\nB: At the college near the park.\nA: What are you studying?\nB: English and history.\nA: When did you start?\nB: Last September.',
      translation:
        'A: Qayerda o‘qiysiz?\nB: Bog‘ yonidagi kollejda.\nA: Nimalarni o‘rganyapsiz?\nB: Ingliz tili va tarixni.\nA: Qachon boshladingiz?\nB: O‘tgan sentabrda.',
      exercises: [
        {
          id: 'en-a1-u1-egi-43-listen-1',
          type: 'multiple-choice',
          prompt: 'Where is the college?',
          options: ['Near the station', 'Near the park', 'Near the bank'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-43-listen-2',
          type: 'multiple-choice',
          prompt: 'When did speaker B start?',
          options: ['Last September', 'Last Monday', 'This morning'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-43-speak-1',
        prompt: 'Ask someone about where they live and what they study.',
        translation: 'Bir odamdan qayerda yashashi va nima o‘rganishini so‘rang.',
        sampleAnswer: 'Where do you live? What are you studying?',
        sampleTranslation: 'Qayerda yashaysiz? Nimani o‘rganyapsiz?',
      },
      {
        id: 'en-a1-u1-egi-43-speak-2',
        prompt: 'Ask two questions about a past trip.',
        translation: 'O‘tgan safar haqida ikkita savol bering.',
        sampleAnswer: 'Where did you go? When did you leave?',
        sampleTranslation: 'Qayerga bordingiz? Qachon jo‘nadingiz?',
      },
    ],
    ieltsQuestion: 'What do you enjoy most about your studies?',
    ieltsSample: 'I enjoy learning new words because I can use them when I speak English.',
    ieltsSampleTranslation:
      'Yangi so‘zlarni o‘rganishni yoqtiraman, chunki inglizcha gapirganda ularni ishlata olaman.',
  },
  'en-a1-u1-egi-44': {
    objective: 'Kim harakat qilgani va kimga harakat qilinganini farqlab so‘rang.',
    phrases: ['Who called you?', 'Who did you call?', 'What happened?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Who called you this morning?\nB: My teacher called me.\nA: Who did you call afterwards?\nB: I called my sister. She wanted to know about the test.',
      transcript:
        'A: Who called you this morning?\nB: My teacher called me.\nA: Who did you call afterwards?\nB: I called my sister. She wanted to know about the test.',
      translation:
        'A: Bugun ertalab sizga kim qo‘ng‘iroq qildi?\nB: O‘qituvchim qo‘ng‘iroq qildi.\nA: Keyin siz kimga qo‘ng‘iroq qildingiz?\nB: Singlimga. U test haqida bilmoqchi edi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-44-listen-1',
          type: 'multiple-choice',
          prompt: 'Who called speaker B?',
          options: ['A teacher', 'A sister', 'A neighbour'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-44-listen-2',
          type: 'multiple-choice',
          prompt: 'Who did speaker B call?',
          options: ['A teacher', 'A sister', 'A doctor'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-44-speak-1',
        prompt: 'Ask who helped a friend yesterday.',
        translation: 'Kecha do‘stingizga kim yordam berganini so‘rang.',
        sampleAnswer: 'Who helped you yesterday? Who explained the exercise?',
        sampleTranslation: 'Kecha sizga kim yordam berdi? Mashqni kim tushuntirdi?',
      },
      {
        id: 'en-a1-u1-egi-44-speak-2',
        prompt: 'Ask who your friend helped.',
        translation: 'Do‘stingiz kimga yordam berganini so‘rang.',
        sampleAnswer: 'Who did you help? What did you explain?',
        sampleTranslation: 'Kimga yordam berdingiz? Nimani tushuntirdingiz?',
      },
    ],
    ieltsQuestion: 'Who has helped you with your studies?',
    ieltsSample: 'My teacher has helped me a lot. She explains difficult grammar clearly.',
    ieltsSampleTranslation:
      'O‘qituvchim menga ko‘p yordam bergan. U qiyin grammatikani aniq tushuntiradi.',
  },
  'en-a1-u1-egi-45': {
    objective: 'Predlogli savollar orqali odam va vaziyat haqida aniqlik kiriting.',
    phrases: ['Who … to?', 'What … about?', 'What is … like?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Who are you waiting for?\nB: My cousin. We are going to meet his new teacher.\nA: What is the teacher like?\nB: She is friendly and patient.\nA: What are you going to talk about?\nB: His progress at school.',
      transcript:
        'A: Who are you waiting for?\nB: My cousin. We are going to meet his new teacher.\nA: What is the teacher like?\nB: She is friendly and patient.\nA: What are you going to talk about?\nB: His progress at school.',
      translation:
        'A: Kimni kutyapsiz?\nB: Amakivachchamni. Uning yangi o‘qituvchisi bilan uchrashamiz.\nA: O‘qituvchi qanday inson?\nB: Samimiy va sabrli.\nA: Nima haqida gaplashasiz?\nB: Uning maktabdagi natijalari haqida.',
      exercises: [
        {
          id: 'en-a1-u1-egi-45-listen-1',
          type: 'multiple-choice',
          prompt: 'Who is speaker B waiting for?',
          options: ['A teacher', 'A cousin', 'A neighbour'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-45-listen-2',
          type: 'multiple-choice',
          prompt: 'How is the teacher described?',
          options: ['Friendly and patient', 'Quiet and angry', 'Strict and impatient'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-45-speak-1',
        prompt: 'Ask about the person I am talking to.',
        translation: 'Men gaplashayotgan odam haqida so‘rang.',
        sampleAnswer: 'Who are you talking to? What are you talking about?',
        sampleTranslation: 'Kim bilan gaplashyapsiz? Nima haqida gaplashyapsiz?',
      },
      {
        id: 'en-a1-u1-egi-45-speak-2',
        prompt: 'Describe a teacher’s personality.',
        translation: 'O‘qituvchining fe’l-atvorini tasvirlang.',
        sampleAnswer: 'My teacher is kind and patient. She listens carefully.',
        sampleTranslation: 'O‘qituvchim mehribon va sabrli. U diqqat bilan tinglaydi.',
      },
    ],
    ieltsQuestion: 'What is your neighbourhood like?',
    ieltsSample: 'It is quiet and friendly. People often talk to each other in the evenings.',
    ieltsSampleTranslation:
      'U tinch va ahil. Odamlar kechqurun ko‘pincha bir-biri bilan suhbatlashadi.',
  },
  'en-a1-u1-egi-46': {
    objective: 'What, which va how bilan tanlov va tafsilotlarni so‘rang.',
    phrases: ['What…?', 'Which…?', 'How…?'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Which bus goes to the museum, the 10 or the 12?\nB: The 12.\nA: How much is a ticket?\nB: Two thousand soums.\nA: What time does it leave?\nB: At half past ten.',
      transcript:
        'A: Which bus goes to the museum, the 10 or the 12?\nB: The 12.\nA: How much is a ticket?\nB: Two thousand soums.\nA: What time does it leave?\nB: At half past ten.',
      translation:
        'A: Muzeyga qaysi avtobus boradi, 10-mi yoki 12-mi?\nB: 12.\nA: Chipta qancha?\nB: Ikki ming so‘m.\nA: Soat nechada jo‘naydi?\nB: O‘n yarimda.',
      exercises: [
        {
          id: 'en-a1-u1-egi-46-listen-1',
          type: 'multiple-choice',
          prompt: 'Which bus goes to the museum?',
          options: ['The 10', 'The 12', 'The 20'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-46-listen-2',
          type: 'multiple-choice',
          prompt: 'When does it leave?',
          options: ['At ten', 'At twelve', 'At half past ten'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-46-speak-1',
        prompt: 'Ask about a course using what and how.',
        translation: 'What va how bilan kurs haqida so‘rang.',
        sampleAnswer: 'What do you study? How often do you have classes?',
        sampleTranslation: 'Nimani o‘rganasiz? Qanchalik tez-tez dars bo‘ladi?',
      },
      {
        id: 'en-a1-u1-egi-46-speak-2',
        prompt: 'Ask me to choose between two activities.',
        translation: 'Ikkita mashg‘ulotdan birini tanlashimni so‘rang.',
        sampleAnswer: 'Which do you prefer, reading or watching films?',
        sampleTranslation: 'Qaysi birini afzal ko‘rasiz, kitob o‘qishnimi yoki film ko‘rishnimi?',
      },
    ],
    ieltsQuestion: 'Which do you prefer, studying at home or in a library?',
    ieltsSample: 'I prefer studying in a library because it is quieter than my home.',
    ieltsSampleTranslation: 'Kutubxonada o‘qishni afzal ko‘raman, chunki u uyimdan tinchroq.',
  },
  'en-a1-u1-egi-47': {
    objective: 'Biror ishga qancha vaqt ketishini so‘rang va ayting.',
    phrases: ['How long does it take…?', 'It takes me…', 'It took…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: How long does it take you to get to college?\nB: It takes me twenty minutes by bus.\nA: How long does it take to walk?\nB: About an hour. Yesterday it took longer because of the rain.',
      transcript:
        'A: How long does it take you to get to college?\nB: It takes me twenty minutes by bus.\nA: How long does it take to walk?\nB: About an hour. Yesterday it took longer because of the rain.',
      translation:
        'A: Kollejga borishingizga qancha vaqt ketadi?\nB: Avtobusda yigirma daqiqa ketadi.\nA: Piyoda qancha vaqt ketadi?\nB: Taxminan bir soat. Kecha yomg‘ir tufayli uzoqroq vaqt ketdi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-47-listen-1',
          type: 'multiple-choice',
          prompt: 'How long is the bus journey?',
          options: ['Ten minutes', 'Twenty minutes', 'An hour'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-47-listen-2',
          type: 'multiple-choice',
          prompt: 'Why did the journey take longer yesterday?',
          options: ['Rain', 'A closed shop', 'An exam'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-47-speak-1',
        prompt: 'How long does it take you to get ready in the morning?',
        translation: 'Ertalab tayyorlanishingizga qancha vaqt ketadi?',
        sampleAnswer: 'It takes me thirty minutes to get ready. I usually have breakfast at home.',
        sampleTranslation: 'Tayyorlanishimga o‘ttiz daqiqa ketadi. Odatda uyda nonushta qilaman.',
      },
      {
        id: 'en-a1-u1-egi-47-speak-2',
        prompt: 'Ask how long two everyday tasks take.',
        translation: 'Ikkita kundalik ishga qancha vaqt ketishini so‘rang.',
        sampleAnswer:
          'How long does it take to cook dinner? How long does it take to walk to school?',
        sampleTranslation:
          'Kechki ovqat tayyorlashga qancha vaqt ketadi? Maktabga piyoda borishga qancha vaqt ketadi?',
      },
    ],
    ieltsQuestion: 'How do you usually get to work or school?',
    ieltsSample: 'I usually take the bus. It takes me about twenty minutes, so it is convenient.',
    ieltsSampleTranslation:
      'Odatda avtobusda boraman. Taxminan yigirma daqiqa ketadi, shuning uchun qulay.',
  },
  'en-a1-u1-egi-48': {
    objective: 'Bilvosita savol bilan ma’lumotni muloyim so‘rang.',
    phrases: ['Do you know where…?', 'Can you tell me…?', 'I don’t know if…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Do you know where the station is?\nB: Yes. It is next to the bank.\nA: Can you tell me what time the ticket office opens?\nB: At eight. I don’t know if it opens on Sundays.',
      transcript:
        'A: Do you know where the station is?\nB: Yes. It is next to the bank.\nA: Can you tell me what time the ticket office opens?\nB: At eight. I don’t know if it opens on Sundays.',
      translation:
        'A: Vokzal qayerdaligini bilasizmi?\nB: Ha. U bank yonida.\nA: Chipta kassasi soat nechada ochilishini ayta olasizmi?\nB: Soat sakkizda. Yakshanba kuni ochilishini bilmayman.',
      exercises: [
        {
          id: 'en-a1-u1-egi-48-listen-1',
          type: 'multiple-choice',
          prompt: 'Where is the station?',
          options: ['Next to the bank', 'Behind the school', 'Opposite the park'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-48-listen-2',
          type: 'multiple-choice',
          prompt: 'What information is uncertain?',
          options: ['The location', 'Sunday opening', 'The opening time'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-48-speak-1',
        prompt: 'Ask politely where the library is.',
        translation: 'Kutubxona qayerdaligini muloyim so‘rang.',
        sampleAnswer: 'Can you tell me where the library is?',
        sampleTranslation: 'Kutubxona qayerdaligini ayta olasizmi?',
      },
      {
        id: 'en-a1-u1-egi-48-speak-2',
        prompt: 'Ask someone about a shop’s opening time.',
        translation: 'Do‘konning ochilish vaqtini so‘rang.',
        sampleAnswer: 'Do you know what time the shop opens?',
        sampleTranslation: 'Do‘kon soat nechada ochilishini bilasizmi?',
      },
    ],
    ieltsQuestion: 'Is it easy to ask for directions in your town?',
    ieltsSample:
      'Yes. Most people are helpful. I usually ask, “Can you tell me where the station is?”',
    ieltsSampleTranslation:
      'Ha. Ko‘pchilik yordam beradi. Men odatda “Vokzal qayerdaligini ayta olasizmi?” deb so‘rayman.',
  },
  'en-a1-u1-egi-49': {
    objective: 'Boshqa odam aytgan gapni mazmunini saqlab yetkazing.',
    phrases: ['She said that…', 'He told me…', 'They said they…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What did Sara say?\nB: She said that she was busy.\nA: Did she tell you about the meeting?\nB: Yes. She told me that it started at nine.\nA: I’ll be there.',
      transcript:
        'A: What did Sara say?\nB: She said that she was busy.\nA: Did she tell you about the meeting?\nB: Yes. She told me that it started at nine.\nA: I’ll be there.',
      translation:
        'A: Sara nima dedi?\nB: U bandligini aytdi.\nA: Sizga yig‘ilish haqida aytdimi?\nB: Ha. U menga yig‘ilish soat to‘qqizda boshlanishini aytdi.\nA: Men boraman.',
      exercises: [
        {
          id: 'en-a1-u1-egi-49-listen-1',
          type: 'multiple-choice',
          prompt: 'How did Sara describe herself?',
          options: ['Tired', 'Busy', 'Ready'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-49-listen-2',
          type: 'multiple-choice',
          prompt: 'When does the meeting start?',
          options: ['At nine', 'At eight', 'At ten'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-49-speak-1',
        prompt: 'Report something a teacher told you.',
        translation: 'O‘qituvchingiz aytgan bir gapni yetkazing.',
        sampleAnswer: 'My teacher told me that practice was important.',
        sampleTranslation: 'O‘qituvchim menga mashq qilish muhimligini aytdi.',
      },
      {
        id: 'en-a1-u1-egi-49-speak-2',
        prompt: 'Report a friend’s message about being busy.',
        translation: 'Do‘stingizning bandligi haqidagi xabarini yetkazing.',
        sampleAnswer: 'Ali said that he was busy. He told me that he could call later.',
        sampleTranslation: 'Ali bandligini aytdi. U menga keyinroq qo‘ng‘iroq qila olishini aytdi.',
      },
    ],
    ieltsQuestion: 'Has anyone given you useful advice?',
    ieltsSample:
      'Yes. My teacher told me that I should practise a little every day. That advice has helped me.',
    ieltsSampleTranslation:
      'Ha. O‘qituvchim har kuni ozroq mashq qilishim kerakligini aytdi. Bu maslahat menga yordam berdi.',
  },
  'en-a1-u1-egi-50': {
    objective: 'Asosiy va -ing fe’l shakllarini vaziyatga mos ishlating.',
    phrases: ['I can…', 'I am …ing.', 'Let’s…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Can you cook?\nB: Yes. I am making soup now.\nA: Can I help?\nB: Yes. Please cut the carrots. I am washing the potatoes.\nA: Let’s eat together when it is ready.',
      transcript:
        'A: Can you cook?\nB: Yes. I am making soup now.\nA: Can I help?\nB: Yes. Please cut the carrots. I am washing the potatoes.\nA: Let’s eat together when it is ready.',
      translation:
        'A: Ovqat pishira olasizmi?\nB: Ha. Hozir sho‘rva tayyorlayapman.\nA: Yordam beraymi?\nB: Ha. Iltimos, sabzilarni to‘g‘rang. Men kartoshkalarni yuvyapman.\nA: Tayyor bo‘lganda birga ovqatlanaylik.',
      exercises: [
        {
          id: 'en-a1-u1-egi-50-listen-1',
          type: 'multiple-choice',
          prompt: 'What is speaker B making?',
          options: ['Soup', 'A cake', 'Bread'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-50-listen-2',
          type: 'multiple-choice',
          prompt: 'What help is requested?',
          options: ['Washing potatoes', 'Cutting carrots', 'Buying food'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-50-speak-1',
        prompt: 'Say what you can do and what you are doing now.',
        translation: 'Nima qila olishingizni va hozir nima qilayotganingizni ayting.',
        sampleAnswer: 'I can cook. I am making dinner now.',
        sampleTranslation: 'Ovqat pishira olaman. Hozir kechki ovqat tayyorlayapman.',
      },
      {
        id: 'en-a1-u1-egi-50-speak-2',
        prompt: 'Give a simple instruction, then describe an action.',
        translation: 'Oddiy ko‘rsatma bering, keyin bir ishni tasvirlang.',
        sampleAnswer: 'Open your book. I am reading the first page.',
        sampleTranslation: 'Kitobingizni oching. Men birinchi sahifani o‘qiyapman.',
      },
    ],
    ieltsQuestion: 'Do you enjoy cooking?',
    ieltsSample: 'Yes. I can cook simple meals. I am learning to make more dishes.',
    ieltsSampleTranslation:
      'Ha. Oddiy taomlarni pishira olaman. Ko‘proq taom tayyorlashni o‘rganyapman.',
  },
  'en-a1-u1-egi-51': {
    objective: 'Yoqtiradigan ishlaringiz va niyatlaringizni fe’l shakllari bilan ayting.',
    phrases: ['I enjoy …ing.', 'I want to…', 'I decided to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What do you enjoy doing after work?\nB: I enjoy reading. I also want to learn to paint.\nA: Have you found a class?\nB: Yes. I decided to join one next month.',
      transcript:
        'A: What do you enjoy doing after work?\nB: I enjoy reading. I also want to learn to paint.\nA: Have you found a class?\nB: Yes. I decided to join one next month.',
      translation:
        'A: Ishdan keyin nima qilishni yoqtirasiz?\nB: Kitob o‘qishni yoqtiraman. Rasm chizishni ham o‘rganmoqchiman.\nA: Kurs topdingizmi?\nB: Ha. Keyingi oy bir kursga yozilishga qaror qildim.',
      exercises: [
        {
          id: 'en-a1-u1-egi-51-listen-1',
          type: 'multiple-choice',
          prompt: 'What does speaker B enjoy?',
          options: ['Painting', 'Reading', 'Driving'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-51-listen-2',
          type: 'multiple-choice',
          prompt: 'When will speaker B join a class?',
          options: ['Tomorrow', 'Next week', 'Next month'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-51-speak-1',
        prompt: 'Say two things you enjoy doing.',
        translation: 'Yoqtiradigan ikkita mashg‘ulotingizni ayting.',
        sampleAnswer: 'I enjoy reading stories and walking with friends.',
        sampleTranslation: 'Hikoya o‘qish va do‘stlarim bilan sayr qilishni yoqtiraman.',
      },
      {
        id: 'en-a1-u1-egi-51-speak-2',
        prompt: 'Say something you want to learn.',
        translation: 'O‘rganmoqchi bo‘lgan narsangizni ayting.',
        sampleAnswer: 'I want to learn to drive. I have decided to take lessons.',
        sampleTranslation: 'Mashina haydashni o‘rganmoqchiman. Dars olishga qaror qildim.',
      },
    ],
    ieltsQuestion: 'What do you enjoy doing in your free time?',
    ieltsSample: 'I enjoy reading because it helps me relax. I also want to learn to paint.',
    ieltsSampleTranslation:
      'Kitob o‘qishni yoqtiraman, chunki bu dam olishimga yordam beradi. Rasm chizishni ham o‘rganmoqchiman.',
  },
  'en-a1-u1-egi-52': {
    objective: 'Kimdandir nima qilishni xohlashingizni va ko‘rsatmani yetkazing.',
    phrases: ['I want you to…', 'She asked me to…', 'He told me to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What did the teacher ask you to do?\nB: She asked me to read the next page.\nA: Did she want you to write a summary?\nB: Yes. She told me to finish it by Friday.',
      transcript:
        'A: What did the teacher ask you to do?\nB: She asked me to read the next page.\nA: Did she want you to write a summary?\nB: Yes. She told me to finish it by Friday.',
      translation:
        'A: O‘qituvchi sizdan nima qilishni so‘radi?\nB: Keyingi sahifani o‘qishimni so‘radi.\nA: Qisqa mazmun yozishingizni xohladimi?\nB: Ha. Uni jumagacha tugatishimni aytdi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-52-listen-1',
          type: 'multiple-choice',
          prompt: 'What was the first task?',
          options: ['Read the next page', 'Write a letter', 'Learn a song'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-52-listen-2',
          type: 'multiple-choice',
          prompt: 'When is the summary due?',
          options: ['Monday', 'Friday', 'Sunday'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-52-speak-1',
        prompt: 'Tell someone what you want them to do.',
        translation: 'Bir odamga undan nima qilishni xohlashingizni ayting.',
        sampleAnswer: 'I want you to read this sentence. I want you to speak slowly.',
        sampleTranslation: 'Bu gapni o‘qishingizni xohlayman. Sekin gapirishingizni xohlayman.',
      },
      {
        id: 'en-a1-u1-egi-52-speak-2',
        prompt: 'Report a request from a teacher or parent.',
        translation: 'O‘qituvchi yoki ota-onaning iltimosini yetkazing.',
        sampleAnswer: 'My teacher asked me to practise every day. My father told me to call him.',
        sampleTranslation:
          'O‘qituvchim har kuni mashq qilishimni so‘radi. Otam unga qo‘ng‘iroq qilishimni aytdi.',
      },
    ],
    ieltsQuestion: 'What do teachers usually ask you to do?',
    ieltsSample:
      'They ask us to prepare for lessons and practise regularly. That helps us understand new topics.',
    ieltsSampleTranslation:
      'Ular darsga tayyorlanishimizni va muntazam mashq qilishimizni so‘raydi. Bu yangi mavzularni tushunishimizga yordam beradi.',
  },
  'en-a1-u1-egi-53': {
    objective: 'Biror joyga borish yoki ish qilish maqsadingizni ayting.',
    phrases: ['I went … to…', 'I use … to…', 'I called … to…'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Why did you go to the library?\nB: To borrow an English book.\nA: Did you stay there?\nB: Yes. I stayed to finish my homework. Then I went to the shop to buy bread.',
      transcript:
        'A: Why did you go to the library?\nB: To borrow an English book.\nA: Did you stay there?\nB: Yes. I stayed to finish my homework. Then I went to the shop to buy bread.',
      translation:
        'A: Nega kutubxonaga bordingiz?\nB: Inglizcha kitob olib turish uchun.\nA: U yerda qoldingizmi?\nB: Ha. Uy vazifamni tugatish uchun qoldim. Keyin non sotib olish uchun do‘konga bordim.',
      exercises: [
        {
          id: 'en-a1-u1-egi-53-listen-1',
          type: 'multiple-choice',
          prompt: 'Why did speaker B go to the library?',
          options: ['To meet a cousin', 'To borrow a book', 'To buy bread'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-53-listen-2',
          type: 'multiple-choice',
          prompt: 'Why did speaker B go to the shop?',
          options: ['To buy bread', 'To study', 'To borrow a book'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-53-speak-1',
        prompt: 'Explain why you went somewhere yesterday.',
        translation: 'Kecha biror joyga nima uchun borganingizni ayting.',
        sampleAnswer: 'I went to the supermarket to buy fruit. I went to the library to study.',
        sampleTranslation:
          'Meva sotib olish uchun supermarketga bordim. O‘qish uchun kutubxonaga bordim.',
      },
      {
        id: 'en-a1-u1-egi-53-speak-2',
        prompt: 'Explain how you use your phone for learning.',
        translation: 'Telefonni o‘qish uchun qanday ishlatishingizni ayting.',
        sampleAnswer: 'I use my phone to listen to English. I use it to review words too.',
        sampleTranslation:
          'Telefonimda inglizcha tinglayman. Undan so‘zlarni takrorlash uchun ham foydalanaman.',
      },
    ],
    ieltsQuestion: 'Why are you learning English?',
    ieltsSample: 'I am learning English to study abroad and talk to people from other countries.',
    ieltsSampleTranslation:
      'Chet elda o‘qish va boshqa mamlakatlardagi odamlar bilan gaplashish uchun ingliz tilini o‘rganyapman.',
  },
  'en-a1-u1-egi-54': {
    objective: 'Sayr, sport va safarlar haqida go birikmalari bilan gapiring.',
    phrases: ['go to…', 'go for a walk', 'go swimming'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What do you do on Sundays?\nB: I go swimming in the morning. Then I go for a walk.\nA: Do you go to the park?\nB: Yes. Sometimes we go on a trip together.',
      transcript:
        'A: What do you do on Sundays?\nB: I go swimming in the morning. Then I go for a walk.\nA: Do you go to the park?\nB: Yes. Sometimes we go on a trip together.',
      translation:
        'A: Yakshanba kunlari nima qilasiz?\nB: Ertalab suzishga boraman. Keyin sayrga chiqaman.\nA: Bog‘ga borasizmi?\nB: Ha. Ba’zan birga safarga chiqamiz.',
      exercises: [
        {
          id: 'en-a1-u1-egi-54-listen-1',
          type: 'multiple-choice',
          prompt: 'What happens in the morning?',
          options: ['Shopping', 'Swimming', 'A trip'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-54-listen-2',
          type: 'multiple-choice',
          prompt: 'Where does speaker B walk?',
          options: ['In the park', 'At the airport', 'At work'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-54-speak-1',
        prompt: 'Describe two activities you go out to do.',
        translation: 'Tashqariga chiqib qiladigan ikkita mashg‘ulotingizni ayting.',
        sampleAnswer: 'I go swimming on Saturdays. I go for a walk every evening.',
        sampleTranslation: 'Shanba kunlari suzishga boraman. Har kechqurun sayrga chiqaman.',
      },
      {
        id: 'en-a1-u1-egi-54-speak-2',
        prompt: 'Suggest a weekend activity.',
        translation: 'Dam olish kuni uchun mashg‘ulot taklif qiling.',
        sampleAnswer: 'Let’s go to the park. We can go for a walk.',
        sampleTranslation: 'Bog‘ga boraylik. Sayr qilishimiz mumkin.',
      },
    ],
    ieltsQuestion: 'What do you usually do at weekends?',
    ieltsSample: 'I often go swimming or go for a walk. Being outside helps me relax.',
    ieltsSampleTranslation:
      'Ko‘pincha suzishga yoki sayrga boraman. Tashqarida bo‘lish dam olishimga yordam beradi.',
  },
  'en-a1-u1-egi-55': {
    objective: 'Get orqali olish, yetib borish va holat o‘zgarishini ayting.',
    phrases: ['get home', 'get a message', 'get tired'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What time did you get home?\nB: At seven. I got a message from my sister on the way.\nA: Was it cold?\nB: Yes. It was getting dark, and I was getting tired.',
      transcript:
        'A: What time did you get home?\nB: At seven. I got a message from my sister on the way.\nA: Was it cold?\nB: Yes. It was getting dark, and I was getting tired.',
      translation:
        'A: Uyga soat nechada yetib keldingiz?\nB: Yettida. Yo‘lda singlimdan xabar oldim.\nA: Sovuqmidi?\nB: Ha. Qorong‘i tushayotgan edi va charchay boshlagandim.',
      exercises: [
        {
          id: 'en-a1-u1-egi-55-listen-1',
          type: 'multiple-choice',
          prompt: 'When did speaker B get home?',
          options: ['At six', 'At seven', 'At eight'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-55-listen-2',
          type: 'multiple-choice',
          prompt: 'Who sent a message?',
          options: ['A sister', 'A teacher', 'A colleague'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-55-speak-1',
        prompt: 'Tell me when you get home and how you feel.',
        translation: 'Uyga qachon yetib kelishingizni va holatingizni ayting.',
        sampleAnswer: 'I usually get home at six. I get tired after a busy day.',
        sampleTranslation: 'Odatda soat oltida uyga yetib kelaman. Band kundan keyin charchayman.',
      },
      {
        id: 'en-a1-u1-egi-55-speak-2',
        prompt: 'Use get to describe a change in the weather.',
        translation: 'Get bilan ob-havo o‘zgarishini tasvirlang.',
        sampleAnswer: 'It is getting cold. It gets dark early in winter.',
        sampleTranslation: 'Havo sovib boryapti. Qishda erta qorong‘i tushadi.',
      },
    ],
    ieltsQuestion: 'What do you usually do when you get home?',
    ieltsSample: 'When I get home, I have a short rest and talk to my family.',
    ieltsSampleTranslation: 'Uyga yetib kelganimda biroz dam olaman va oilam bilan gaplashaman.',
  },
  'en-a1-u1-egi-56': {
    objective: 'Kundalik ishlar va tayyorlash faoliyatida do va make ni farqlang.',
    phrases: ['do homework', 'make dinner', 'make a plan'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What did you do yesterday evening?\nB: I did my homework and made dinner.\nA: What did you make?\nB: Soup. Then I made a plan for the weekend.\nA: I need to do some shopping.',
      transcript:
        'A: What did you do yesterday evening?\nB: I did my homework and made dinner.\nA: What did you make?\nB: Soup. Then I made a plan for the weekend.\nA: I need to do some shopping.',
      translation:
        'A: Kecha kechqurun nima qildingiz?\nB: Uy vazifamni bajardim va kechki ovqat tayyorladim.\nA: Nima tayyorladingiz?\nB: Sho‘rva. Keyin dam olish kunlariga reja tuzdim.\nA: Men biroz xarid qilishim kerak.',
      exercises: [
        {
          id: 'en-a1-u1-egi-56-listen-1',
          type: 'multiple-choice',
          prompt: 'What meal did speaker B make?',
          options: ['A cake', 'Soup', 'Salad'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-56-listen-2',
          type: 'multiple-choice',
          prompt: 'What does speaker A need to do?',
          options: ['Homework', 'Exercise', 'Shopping'],
          correctAnswer: 2,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-56-speak-1',
        prompt: 'Tell me one thing you do and one thing you make at home.',
        translation: 'Uyda do va make bilan bajaradigan ishlaringizni ayting.',
        sampleAnswer: 'I do the cleaning. I also make breakfast.',
        sampleTranslation: 'Tozalash ishlarini qilaman. Nonushta ham tayyorlayman.',
      },
      {
        id: 'en-a1-u1-egi-56-speak-2',
        prompt: 'Describe what you did yesterday using did and made.',
        translation: 'Kecha qilgan ishlaringizni did va made bilan ayting.',
        sampleAnswer: 'I did my homework. Then I made tea for my family.',
        sampleTranslation: 'Uy vazifamni bajardim. Keyin oilam uchun choy damladim.',
      },
    ],
    ieltsQuestion: 'Do you prefer doing housework or cooking?',
    ieltsSample:
      'I prefer cooking. I like making simple meals, but I also do the cleaning when I need to.',
    ieltsSampleTranslation:
      'Ovqat pishirishni afzal ko‘raman. Oddiy taomlar tayyorlashni yoqtiraman, lekin kerak bo‘lsa tozalash ishlarini ham qilaman.',
  },
  'en-a1-u1-egi-57': {
    objective: 'Ovqatlanish, dam olish va kundalik ishlarni have bilan ifodalang.',
    phrases: ['have breakfast', 'have a shower', 'have a break'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: What time do you have breakfast?\nB: At seven. First I have a shower, then I have breakfast.\nA: Do you have a break at work?\nB: Yes. I have a short break at eleven.',
      transcript:
        'A: What time do you have breakfast?\nB: At seven. First I have a shower, then I have breakfast.\nA: Do you have a break at work?\nB: Yes. I have a short break at eleven.',
      translation:
        'A: Soat nechada nonushta qilasiz?\nB: Yettida. Avval dush qabul qilaman, keyin nonushta qilaman.\nA: Ishda tanaffus qilasizmi?\nB: Ha. Soat o‘n birda qisqa tanaffus qilaman.',
      exercises: [
        {
          id: 'en-a1-u1-egi-57-listen-1',
          type: 'multiple-choice',
          prompt: 'When does speaker B have breakfast?',
          options: ['At seven', 'At eleven', 'At eight'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-57-listen-2',
          type: 'multiple-choice',
          prompt: 'What happens at eleven?',
          options: ['A shower', 'A break', 'Breakfast'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-57-speak-1',
        prompt: 'Describe your morning using have.',
        translation: 'Ertalabki tartibingizni have bilan ayting.',
        sampleAnswer: 'I have a shower at six. Then I have breakfast with my family.',
        sampleTranslation: 'Soat oltida dush qabul qilaman. Keyin oilam bilan nonushta qilaman.',
      },
      {
        id: 'en-a1-u1-egi-57-speak-2',
        prompt: 'Suggest taking a break.',
        translation: 'Tanaffus qilishni taklif qiling.',
        sampleAnswer: 'Let’s have a break. We can have some tea.',
        sampleTranslation: 'Tanaffus qilaylik. Choy ichishimiz mumkin.',
      },
    ],
    ieltsQuestion: 'Do you usually have breakfast at home?',
    ieltsSample:
      'Yes. I have breakfast with my family before I leave for class. It is a good start to the day.',
    ieltsSampleTranslation:
      'Ha. Darsga ketishdan oldin oilam bilan nonushta qilaman. Bu kunning yaxshi boshlanishi.',
  },
  'en-a1-u1-egi-58': {
    objective: 'Ega va to‘ldiruvchi olmoshlarini odamlar haqida gapirganda ishlating.',
    phrases: ['She helps me.', 'I call him.', 'We know them.'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Do you know Ali and Sara?\nB: Yes, I know them. They study with me.\nA: Can you call Sara?\nB: Yes, I can call her. She helped me yesterday.',
      transcript:
        'A: Do you know Ali and Sara?\nB: Yes, I know them. They study with me.\nA: Can you call Sara?\nB: Yes, I can call her. She helped me yesterday.',
      translation:
        'A: Ali va Sarani taniysizmi?\nB: Ha, ularni taniyman. Ular men bilan o‘qiydi.\nA: Saraga qo‘ng‘iroq qila olasizmi?\nB: Ha, unga qo‘ng‘iroq qila olaman. U kecha menga yordam berdi.',
      exercises: [
        {
          id: 'en-a1-u1-egi-58-listen-1',
          type: 'multiple-choice',
          prompt: 'Who studies with speaker B?',
          options: ['Only Ali', 'Ali and Sara', 'Only Sara'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-58-listen-2',
          type: 'multiple-choice',
          prompt: 'Who helped speaker B yesterday?',
          options: ['Sara', 'Ali', 'Speaker A'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-58-speak-1',
        prompt: 'Describe someone who helps you and how you help them.',
        translation: 'Sizga yordam beradigan odam va unga yordamingiz haqida ayting.',
        sampleAnswer: 'My sister helps me with English. I help her with maths.',
        sampleTranslation:
          'Singlim menga ingliz tilidan yordam beradi. Men unga matematikadan yordam beraman.',
      },
      {
        id: 'en-a1-u1-egi-58-speak-2',
        prompt: 'Tell me about two friends using they and them.',
        translation: 'Ikki do‘stingiz haqida they va them bilan ayting.',
        sampleAnswer: 'They live near me. I see them every weekend.',
        sampleTranslation: 'Ular menga yaqin joyda yashaydi. Ularni har dam olish kuni ko‘raman.',
      },
    ],
    ieltsQuestion: 'Who do you spend your free time with?',
    ieltsSample: 'I spend time with my cousins. They live nearby, and I often visit them.',
    ieltsSampleTranslation:
      'Bo‘sh vaqtimni qarindoshlarim bilan o‘tkazaman. Ular yaqin joyda yashaydi va men ularnikiga tez-tez boraman.',
  },
  'en-a1-u1-egi-59': {
    objective: 'Buyumlarning kimga tegishli ekanini otdan oldingi egalik olmoshi bilan ayting.',
    phrases: ['my book', 'her bag', 'their house'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Is this your bag?\nB: No. My bag is blue. That is Sara’s bag.\nA: Where is her notebook?\nB: It is on the desk. Our books are there too.',
      transcript:
        'A: Is this your bag?\nB: No. My bag is blue. That is Sara’s bag.\nA: Where is her notebook?\nB: It is on the desk. Our books are there too.',
      translation:
        'A: Bu sizning sumkangizmi?\nB: Yo‘q. Mening sumkam ko‘k. Bu Saraning sumkasi.\nA: Uning daftari qayerda?\nB: Stol ustida. Bizning kitoblarimiz ham o‘sha yerda.',
      exercises: [
        {
          id: 'en-a1-u1-egi-59-listen-1',
          type: 'multiple-choice',
          prompt: 'What colour is speaker B’s bag?',
          options: ['Red', 'Blue', 'Black'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-59-listen-2',
          type: 'multiple-choice',
          prompt: 'Where is Sara’s notebook?',
          options: ['On the desk', 'In the bag', 'On the chair'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-59-speak-1',
        prompt: 'Describe three belongings using my and your.',
        translation: 'My va your bilan uchta buyumni ayting.',
        sampleAnswer: 'My phone is black. My bag is blue. Is your notebook new?',
        sampleTranslation: 'Telefonim qora. Sumkam ko‘k. Daftaringiz yangimi?',
      },
      {
        id: 'en-a1-u1-egi-59-speak-2',
        prompt: 'Tell me about a family member using his or her.',
        translation: 'His yoki her bilan oila a’zongiz haqida ayting.',
        sampleAnswer: 'My sister is a student. Her school is near our house.',
        sampleTranslation: 'Singlim o‘quvchi. Uning maktabi uyimizga yaqin.',
      },
    ],
    ieltsQuestion: 'What do you like most about your home?',
    ieltsSample: 'I like our kitchen because it is bright. My family spends a lot of time there.',
    ieltsSampleTranslation:
      'Oshxonamizni yoqtiraman, chunki u yorug‘. Oilam u yerda ko‘p vaqt o‘tkazadi.',
  },
  'en-a1-u1-egi-60': {
    objective: 'Otni takrorlamasdan mine, yours va boshqa egalik olmoshlarini ishlating.',
    phrases: ['It is mine.', 'Is it yours?', 'Those are hers.'],
    listening: {
      title: 'Qisqa suhbat',
      instructions:
        'Suhbatni tinglang va savollarga javob bering. Keyin ikkita gapni ovoz chiqarib qaytaring.',
      audioText:
        'A: Is this notebook yours?\nB: Yes, it is mine. Thank you.\nA: And whose pens are these?\nB: They are Ali’s. The red pen is mine, but the blue ones are his.',
      transcript:
        'A: Is this notebook yours?\nB: Yes, it is mine. Thank you.\nA: And whose pens are these?\nB: They are Ali’s. The red pen is mine, but the blue ones are his.',
      translation:
        'A: Bu daftar siznikimi?\nB: Ha, meniki. Rahmat.\nA: Bu ruchkalar kimniki?\nB: Ular Aliniki. Qizil ruchka meniki, lekin ko‘klari uniki.',
      exercises: [
        {
          id: 'en-a1-u1-egi-60-listen-1',
          type: 'multiple-choice',
          prompt: 'Who owns the notebook?',
          options: ['Ali', 'Speaker B', 'Speaker A'],
          correctAnswer: 1,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
        {
          id: 'en-a1-u1-egi-60-listen-2',
          type: 'multiple-choice',
          prompt: 'Who owns the blue pens?',
          options: ['Ali', 'Speaker B', 'A teacher'],
          correctAnswer: 0,
          explanation: 'Javobni suhbat matnidan tekshiring.',
        },
      ],
    },
    questions: [
      {
        id: 'en-a1-u1-egi-60-speak-1',
        prompt: 'Describe two things that belong to you using mine.',
        translation: 'Mine bilan sizga tegishli ikkita narsani ayting.',
        sampleAnswer: 'This book is mine. The bag near the door is mine too.',
        sampleTranslation: 'Bu kitob meniki. Eshik yonidagi sumka ham meniki.',
      },
      {
        id: 'en-a1-u1-egi-60-speak-2',
        prompt: 'Ask about a lost item and answer with an independent possessive.',
        translation: 'Yo‘qolgan buyum haqida so‘rang va egalik olmoshi bilan javob bering.',
        sampleAnswer: 'Is this pen yours? No, it is hers.',
        sampleTranslation: 'Bu ruchka siznikimi? Yo‘q, uniki.',
      },
    ],
    ieltsQuestion: 'Do you ever share things with friends?',
    ieltsSample:
      'Yes. My friend borrows my books, and I sometimes borrow hers. We take care of each other’s things.',
    ieltsSampleTranslation:
      'Ha. Dugonam kitoblarimni olib turadi va men ba’zan unikilarni olib turaman. Bir-birimizning narsalarimizni ehtiyot qilamiz.',
  },
};

export const SPEAKING_QUIZZES_21_60: Record<string, [string, string[], number, string][]> = {
  'en-a1-u1-passive-present-past': [
    ['Rice ___ grown here.', ['is', 'does', 'has'], 0, 'Majhul nisbat is + V3 bilan yasaladi.'],
    [
      'These houses ___ built in 1990.',
      ['was', 'were', 'are being'],
      1,
      'Ko‘plikdagi o‘tgan majhul shakl were built.',
    ],
    [
      'The room was ___ yesterday.',
      ['clean', 'cleaning', 'cleaned'],
      2,
      'Was dan keyin V3 keladi.',
    ],
    [
      'Where is the tea grown?',
      ['India', 'China', 'Uzbekistan'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What was replaced last year?',
      ['The roof', 'The windows', 'The doors'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-passive-continuous-perfect': [
    [
      'The bridge is ___ repaired now.',
      ['been', 'being', 'be'],
      1,
      'Hozir bajarilayotgan ish is being + V3.',
    ],
    [
      'The letters have ___ sent.',
      ['being', 'be', 'been'],
      2,
      'Present Perfect Passive have been + V3.',
    ],
    ['The walls are being ___.', ['painted', 'paint', 'painting'], 0, 'Being dan keyin V3.'],
    [
      'What is happening now?',
      ['Painting', 'Roof repair', 'A lesson'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What has been installed?',
      ['New windows', 'New lights', 'New doors'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-auxiliary-be-have-do': [
    ['___ you seen this film?', ['Have', 'Are', 'Do'], 0, 'V3 bilan Perfect savoli Have you…?'],
    ['___ she reading now?', ['Does', 'Is', 'Has'], 1, 'Davomli zamonda Is she reading?'],
    ['___ he call yesterday?', ['Has', 'Is', 'Did'], 2, 'Past Simple savolida did ishlatiladi.'],
    [
      'Where is Sara?',
      ['At home', 'In the office', 'At the station'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When does Sara work there?',
      ['Every day', 'On Fridays', 'On Mondays'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-regular-irregular-verbs': [
    [
      'She ___ a letter yesterday.',
      ['written', 'wrote', 'write'],
      1,
      'Write ning V2 shakli wrote.',
    ],
    ['We have ___ lunch.', ['ate', 'eat', 'eaten'], 2, 'Eat ning V3 shakli eaten.'],
    [
      'He ___ his room yesterday.',
      ['cleaned', 'clean', 'cleans'],
      0,
      'Muntazam fe’lga -ed qo‘shiladi.',
    ],
    [
      'Where did speaker B go?',
      ['The museum', 'The library', 'The cinema'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What has the teacher done?',
      ['Written a report', 'Read the report', 'Visited the museum'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-used-to': [
    ['I used to ___ here.', ['live', 'lived', 'living'], 0, 'Used to dan keyin asosiy shakl.'],
    ['Did she ___ to play chess?', ['used', 'use', 'using'], 1, 'Did dan keyin use to.'],
    ["He didn't ___ to drink coffee.", ['used', 'using', 'use'], 2, 'Didn’t dan keyin use to.'],
    [
      'Who walked with speaker B?',
      ['A teacher', 'A friend', 'A brother'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'How does speaker B usually travel now?',
      ['By bus', 'On foot', 'By bicycle'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-future-arrangements': [
    [
      'We ___ the doctor at ten tomorrow. The appointment is booked.',
      ['are seeing', 'saw', 'have seen'],
      0,
      'Kelishilgan uchrashuv uchun Present Continuous.',
    ],
    ['What are you ___ on Friday?', ['do', 'doing', 'did'], 1, 'Are dan keyin -ing shakli.'],
    [
      'She ___ her parents tomorrow. The tickets are booked.',
      ['visited', 'visit', 'is visiting'],
      2,
      'Oldindan belgilangan kelajak reja is visiting.',
    ],
    [
      'When is the café meeting?',
      ['At six', 'At ten', 'At twelve'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'How are they going to the concert?',
      ['By taxi', 'On foot', 'By bus'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-going-to': [
    [
      'She is going to ___ English.',
      ['studies', 'studying', 'study'],
      2,
      'Going to dan keyin asosiy shakl.',
    ],
    [
      'Look at those clouds. It ___ rain.',
      ['is going to', 'has gone to', 'went to'],
      0,
      'Hozirgi belgi asosida is going to.',
    ],
    ['We ___ going to visit Ali.', ['is', 'are', 'am'], 1, 'We bilan are going to.'],
    [
      'What does speaker B plan to learn?',
      ['Cooking', 'Driving', 'Swimming'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What suggests rain?',
      ['Dark clouds', 'A wet floor', 'A weather app'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-will-decisions-offers': [
    [
      'The phone is ringing. I ___ answer it.',
      ['have', 'will', 'did'],
      1,
      'Hozir qilingan qaror uchun will.',
    ],
    ['___ I open the window for you?', ['Did', 'Have', 'Shall'], 2, 'Shall I yordam taklifi.'],
    ['Shall we ___ for a walk?', ['go', 'going', 'went'], 0, 'Shall dan keyin asosiy shakl.'],
    [
      'What help is offered?',
      ['Carrying a bag', 'Buying a bag', 'Calling a taxi'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What will speaker B check?',
      ['The price', 'The timetable', 'The weather'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-will-predictions': [
    ['I think she ___ pass the test.', ['has', 'will', 'was'], 1, 'Kelajak taxmini uchun will.'],
    ['He won’t ___ late.', ['is', 'being', 'be'], 2, 'Won’t dan keyin be.'],
    [
      '___ people use fewer cars in the future?',
      ['Will', 'Have', 'Did'],
      0,
      'Kelajak savolida Will egadan oldin keladi.',
    ],
    [
      'What does speaker B predict?',
      ['Fewer buses', 'More buses', 'More schools'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What does speaker B hope about roads?',
      ['They will be quieter', 'They will close', 'They will be longer'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-might': [
    ['She might ___ tomorrow.', ['comes', 'come', 'came'], 1, 'Might dan keyin asosiy shakl.'],
    ['It might ___ tonight.', ['rain', 'rains', 'raining'], 0, 'Might rain shakli to‘g‘ri.'],
    ['I ___ go. I am not sure yet.', ['must to', 'am', 'might'], 2, 'Noaniq ehtimol uchun might.'],
    [
      'Is speaker B certain about coming?',
      ['Yes', 'No', 'The picnic is cancelled'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Why might speaker B be busy?',
      ['An exam', 'A holiday', 'Work'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-can-could': [
    ['She can ___ well.', ['sing', 'sings', 'singing'], 0, 'Can dan keyin asosiy shakl.'],
    [
      'When I was five, I ___ swim. (Suza olmasdim.)',
      ["can't", "couldn't", "mustn't"],
      1,
      'O‘tgan qobiliyat inkori couldn’t.',
    ],
    [
      'Can they cook? — Yes, ___.',
      ['they do', 'they are', 'they can'],
      2,
      'Can savoliga can bilan qisqa javob.',
    ],
    [
      'What could speaker B not do at five?',
      ['Swim', 'Ride a bike', 'Read'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who taught speaker B to ride a bike?',
      ['A friend', 'A father', 'A teacher'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-must-mustnt-neednt': [
    [
      'You ___ touch that wire. It is dangerous.',
      ["needn't", "mustn't", 'must'],
      1,
      'Mustn’t taqiqni bildiradi.',
    ],
    [
      'We have pens. You ___ bring one.',
      ["needn't", "mustn't", 'must'],
      0,
      'Needn’t qilish shart emasligini bildiradi.',
    ],
    ['You must ___ a seat belt.', ['wears', 'wearing', 'wear'], 2, 'Must dan keyin asosiy shakl.'],
    [
      'What must visitors wear?',
      ['A hat', 'Safety glasses', 'A scarf'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What is not necessary?',
      ['Wearing glasses', 'Following rules', 'Bringing a coat'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-should': [
    [
      'You should ___ more water.',
      ['drink', 'drinks', 'drinking'],
      0,
      'Should dan keyin asosiy shakl.',
    ],
    [
      '___ I call the teacher?',
      ['Has', 'Should', 'Did to'],
      1,
      'Maslahat so‘rash uchun Should I…?',
    ],
    [
      'You ___ stay up so late. It makes you tired.',
      ["shouldn't", 'must to', 'should to'],
      0,
      'Shouldn’t qilmaslikni maslahat beradi.',
    ],
    [
      'What problem does speaker A have?',
      ['Feeling tired', 'Losing a key', 'Being late'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What should speaker A do earlier?',
      ['Work', 'Go to bed', 'Have lunch'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-have-to': [
    ['She ___ to leave early.', ['have', 'has', 'having'], 1, 'She bilan has to.'],
    ['We ___ to pay yesterday.', ['have', 'has', 'had'], 2, 'O‘tgan majburiyat had to.'],
    [
      "You don't have to come. This means ___.",
      ['it is not necessary', 'it is forbidden', 'you must come'],
      0,
      'Don’t have to zarurat yo‘qligini bildiradi.',
    ],
    [
      'When does speaker B start work?',
      ['At nine', 'At eight', 'At seven'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What happened last Sunday?',
      ['A friend needed help', 'There was work', 'There was an exam'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-would-like': [
    [
      'I would like ___ you.',
      ['meet', 'to meet', 'meeting'],
      1,
      'Would like dan keyin fe’l to bilan keladi.',
    ],
    ['Would you like ___ tea?', ['some', 'to some', 'a some'], 0, 'Taklifda some tea ishlatiladi.'],
    ['I’d like to ___ here.', ['sitting', 'sits', 'sit'], 2, 'To dan keyin asosiy shakl.'],
    [
      'What drink does speaker B want?',
      ['Coffee', 'Black tea', 'Green tea'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Where would speaker B like to sit?',
      ['Near the window', 'Outside', 'Near the door'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-36': [
    ['There ___ two windows.', ['is', 'are', 'am'], 1, 'Ko‘plikda there are.'],
    ['___ there a bank nearby?', ['Is', 'Are', 'Has'], 0, 'Birlik uchun Is there…?'],
    ['There ___ any chairs.', ["isn't", "hasn't", "aren't"], 2, 'Ko‘plik inkorida aren’t.'],
    [
      'How many cafés are there?',
      ['One', 'Two', 'Three'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What is not in the area?',
      ['A park', 'A shop', 'A bank'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-37': [
    [
      'There ___ three visitors yesterday.',
      ['was', 'were', 'is'],
      1,
      'Ko‘plik o‘tgan zamonda were.',
    ],
    ['There will ___ a meeting.', ['be', 'been', 'being'], 0, 'Will dan keyin be.'],
    ['There ___ been many changes.', ['has', 'is', 'have'], 2, 'Many changes ko‘plik, have been.'],
    [
      'What was there before?',
      ['A school', 'A factory', 'A park'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What will there be next year?',
      ['A new bus stop', 'A new factory', 'A new hospital'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-38': [
    ['___ is snowing outside.', ['It', 'There', 'They'], 0, 'Ob-havo uchun it ega bo‘ladi.'],
    ['It ___ ten minutes to get there.', ['take', 'takes', 'taking'], 1, 'It bilan takes.'],
    ['What time is ___?', ['there', 'they', 'it'], 2, 'Vaqtni so‘rashda What time is it?'],
    [
      'What is the weather like?',
      ['Warm', 'Cold', 'Rainy'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'How long is the walk?',
      ['Ten minutes', 'One hour', 'Thirty minutes'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-39': [
    [
      'She can swim, but I ___.',
      ["can't", "don't", "haven't"],
      0,
      'Can ni takrorlamaslik uchun can’t ishlatiladi.',
    ],
    [
      'I like tea, but he ___.',
      ["isn't", "doesn't", "hasn't"],
      1,
      'Like fe’li Simple zamonda does yordamchisini oladi.',
    ],
    [
      'Have you finished? — Yes, ___.',
      ['I do', 'I am', 'I have'],
      2,
      'Have savoliga have bilan javob.',
    ],
    [
      'Who does not drink coffee?',
      ['Speaker A', 'Speaker B', 'The sister'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who can cook?',
      ['The sister', 'Speaker B', 'Neither speaker'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-40': [
    ['I work here. — ___ you?', ['Do', 'Are', 'Have'], 0, 'Work bilan qayta savolda do.'],
    ['I have finished. — ___ you?', ['Do', 'Have', 'Are'], 1, 'Have ni qayta savolda saqlaymiz.'],
    [
      'She is learning English. — ___ she?',
      ['Does', 'Has', 'Is'],
      2,
      'Is yordamchisi qayta savolda ham ishlatiladi.',
    ],
    [
      'Where does speaker A work?',
      ['A school', 'A library', 'A shop'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What is the sister doing?',
      ['Preparing for an exam', 'Looking for work', 'Travelling'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-41': [
    ['I am tired. — So ___ I.', ['do', 'am', 'have'], 1, 'Be fe’li bilan so am I.'],
    [
      'I don’t smoke. — Neither ___ I.',
      ['am', 'have', 'do'],
      2,
      'Don’t bilan qo‘shilishda neither do I.',
    ],
    [
      'She likes tea, and I do ___.',
      ['too', 'either', 'neither'],
      0,
      'Darak gapga too bilan qo‘shilamiz.',
    ],
    [
      'What do both speakers like?',
      ['Walking in the morning', 'Crowded buses', 'Driving'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who dislikes crowded buses?',
      ['Only speaker A', 'Both speakers', 'Neither speaker'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-42': [
    ['He ___ like coffee.', ["doesn't", "isn't", "hasn't"], 0, 'Like bilan doesn’t.'],
    ['I ___ seen that film.', ["don't", "haven't", 'am not'], 1, 'Seen bilan haven’t.'],
    [
      'They ___ at home yesterday.',
      ["isn't", "doesn't", "weren't"],
      2,
      'O‘tgan holat ko‘plikda weren’t.',
    ],
    [
      'What has speaker B not done?',
      ['Bought a ticket', 'Packed a bag', 'Called a friend'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Why is speaker B busy?',
      ['There is little free time', 'The bag is lost', 'The train is late'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-43': [
    ['Where ___ live?', ['does he', 'he does', 'he'], 0, 'Yordamchi fe’l egadan oldin.'],
    ['What ___ doing?', ['you are', 'are you', 'you'], 1, 'Savolda are you doing.'],
    [
      'When ___ leave yesterday?',
      ['you did', 'have you', 'did you'],
      2,
      'Past Simple savolida did + ega.',
    ],
    [
      'Where is the college?',
      ['Near the station', 'Near the park', 'Near the bank'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When did speaker B start?',
      ['Last September', 'Last Monday', 'This morning'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-44': [
    [
      'Who ___ the window? (Kim ochdi?)',
      ['opened', 'did opened', 'open'],
      0,
      'Who ega bo‘lsa did qo‘shilmaydi.',
    ],
    ['Who did you ___?', ['helped', 'help', 'helping'], 1, 'Did dan keyin asosiy shakl.'],
    [
      'What ___ last night? (Nima bo‘ldi?)',
      ['did happened', 'happen', 'happened'],
      2,
      'What ega bo‘lgan savolda happened.',
    ],
    [
      'Who called speaker B?',
      ['A teacher', 'A sister', 'A neighbour'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who did speaker B call?',
      ['A teacher', 'A sister', 'A doctor'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-45': [
    ['Who are you talking ___?', ['to', 'of', 'from'], 0, 'Talk to someone.'],
    ['What are they talking ___?', ['at', 'about', 'to'], 1, 'Mavzu talk about orqali beriladi.'],
    [
      'What is your teacher ___? (Qanday inson?)',
      ['as', 'to', 'like'],
      2,
      'What is someone like? fe’l-atvorni so‘raydi.',
    ],
    [
      'Who is speaker B waiting for?',
      ['A teacher', 'A cousin', 'A neighbour'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'How is the teacher described?',
      ['Friendly and patient', 'Quiet and angry', 'Strict and impatient'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-46': [
    ['___ old are you?', ['How', 'What', 'Which'], 0, 'Yosh uchun how old.'],
    [
      '___ bus do we need, the 5 or the 8?',
      ['How', 'Which', 'Who'],
      1,
      'Ma’lum variantdan tanlash uchun which.',
    ],
    ['___ time does class begin?', ['How', 'Who', 'What'], 2, 'Vaqt uchun what time.'],
    [
      'Which bus goes to the museum?',
      ['The 10', 'The 12', 'The 20'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When does it leave?',
      ['At ten', 'At twelve', 'At half past ten'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-47': [
    ['How long does it ___?', ['take', 'takes', 'taking'], 0, 'Does dan keyin take.'],
    ['It ___ me ten minutes every day.', ['take', 'takes', 'taking'], 1, 'It bilan takes.'],
    ['Yesterday it ___ an hour.', ['take', 'takes', 'took'], 2, 'O‘tgan zamonda took.'],
    [
      'How long is the bus journey?',
      ['Ten minutes', 'Twenty minutes', 'An hour'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Why did the journey take longer yesterday?',
      ['Rain', 'A closed shop', 'An exam'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-48': [
    [
      'Do you know where ___?',
      ['she lives', 'does she live', 'lives she'],
      0,
      'Bilvosita savolda darak tartibi.',
    ],
    [
      'Can you tell me what time ___?',
      ['does it start', 'it starts', 'starts it'],
      1,
      'Ichki gapda ega fe’ldan oldin.',
    ],
    [
      'I don’t know ___ he is at home.',
      ['what', 'where to', 'if'],
      2,
      'Ha/yo‘q ma’nosidagi bilvosita savolda if.',
    ],
    [
      'Where is the station?',
      ['Next to the bank', 'Behind the school', 'Opposite the park'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What information is uncertain?',
      ['The location', 'Sunday opening', 'The opening time'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-49': [
    ['He ___ me he was tired.', ['told', 'said', 'spoke'], 0, 'Tell dan keyin odam keladi.'],
    ['She said that she ___ busy.', ['is be', 'was', 'were'], 1, 'O‘tgan nutqda I am → she was.'],
    [
      'Choose the correct sentence.',
      ['She said me the news.', 'She told to me the news.', 'She told me the news.'],
      2,
      'Tell someone something tuzilmasi.',
    ],
    [
      'How did Sara describe herself?',
      ['Tired', 'Busy', 'Ready'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When does the meeting start?',
      ['At nine', 'At eight', 'At ten'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-50': [
    ['They are ___ now.', ['work', 'working', 'works'], 1, 'Be dan keyin davomli shaklda -ing.'],
    ['She can ___ well.', ['swims', 'swimming', 'swim'], 2, 'Modal fe’ldan keyin asosiy shakl.'],
    ['Let’s ___ outside.', ['go', 'going', 'went'], 0, 'Let’s dan keyin asosiy shakl.'],
    [
      'What is speaker B making?',
      ['Soup', 'A cake', 'Bread'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What help is requested?',
      ['Washing potatoes', 'Cutting carrots', 'Buying food'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-51': [
    ['I enjoy ___.', ['reading', 'to read', 'read'], 0, 'Enjoy dan keyin -ing.'],
    ['She wants ___ English.', ['learning', 'to learn', 'learn'], 1, 'Want dan keyin to + fe’l.'],
    ['We decided ___ home.', ['going', 'go', 'to go'], 2, 'Decide dan keyin to + fe’l.'],
    [
      'What does speaker B enjoy?',
      ['Painting', 'Reading', 'Driving'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When will speaker B join a class?',
      ['Tomorrow', 'Next week', 'Next month'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-52': [
    ['I want you ___ here.', ['stay', 'to stay', 'staying'], 1, 'Want + odam + to + fe’l.'],
    ['She told me ___ wait.', ['to', 'for', 'at'], 0, 'Tell someone to do something.'],
    ['He asked her ___ the door.', ['opens', 'opening', 'to open'], 2, 'Ask + odam + to + fe’l.'],
    [
      'What was the first task?',
      ['Read the next page', 'Write a letter', 'Learn a song'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'When is the summary due?',
      ['Monday', 'Friday', 'Sunday'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-53': [
    ['I went out ___ bread.', ['to buy', 'buying', 'bought'], 0, 'Maqsad uchun to + fe’l.'],
    [
      'She called ___ for help.',
      ['asking', 'to ask', 'asked'],
      1,
      'Maqsad to ask bilan ifodalanadi.',
    ],
    ['We use maps ___ places.', ['found', 'finding', 'to find'], 2, 'Maqsad uchun to find.'],
    [
      'Why did speaker B go to the library?',
      ['To meet a cousin', 'To borrow a book', 'To buy bread'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Why did speaker B go to the shop?',
      ['To buy bread', 'To study', 'To borrow a book'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-54': [
    [
      'We go ___ every Saturday.',
      ['swimming', 'to swimming', 'swim'],
      0,
      'Faoliyat uchun go + -ing.',
    ],
    ['Let’s go ___ a walk.', ['to', 'for', 'on'], 1, 'Go for a walk birikmasi.'],
    ['They went ___ a trip.', ['at', 'for', 'on'], 2, 'Go on a trip birikmasi.'],
    [
      'What happens in the morning?',
      ['Shopping', 'Swimming', 'A trip'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Where does speaker B walk?',
      ['In the park', 'At the airport', 'At work'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-55': [
    ['What time did you ___ home?', ['get', 'make', 'do'], 0, 'Get home yetib kelishni bildiradi.'],
    [
      'It is ___ dark.',
      ['get', 'getting', 'gets'],
      1,
      'Be + getting holat o‘zgarishini bildiradi.',
    ],
    ['I ___ a message yesterday.', ['get', 'getting', 'got'], 2, 'Get ning o‘tgan shakli got.'],
    [
      'When did speaker B get home?',
      ['At six', 'At seven', 'At eight'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who sent a message?',
      ['A sister', 'A teacher', 'A colleague'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-56': [
    ['Please ___ your homework.', ['do', 'make', 'get'], 0, 'Do homework birikmasi.'],
    ['Can you ___ a cake?', ['do', 'make', 'have'], 1, 'Make a cake birikmasi.'],
    [
      'She ___ a mistake yesterday.',
      ['did', 'had', 'made'],
      2,
      'Make a mistake, o‘tgan shakli made.',
    ],
    [
      'What meal did speaker B make?',
      ['A cake', 'Soup', 'Salad'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What does speaker A need to do?',
      ['Homework', 'Exercise', 'Shopping'],
      2,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-57': [
    ['Let’s ___ a break.', ['make', 'have', 'do'], 1, 'Have a break birikmasi.'],
    [
      'I ___ breakfast at seven yesterday.',
      ['have', 'has', 'had'],
      2,
      'O‘tgan zamonda had breakfast.',
    ],
    ['She usually ___ a shower in the morning.', ['has', 'have', 'having'], 0, 'She bilan has.'],
    [
      'When does speaker B have breakfast?',
      ['At seven', 'At eleven', 'At eight'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'What happens at eleven?',
      ['A shower', 'A break', 'Breakfast'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-58': [
    [
      'I saw ___ yesterday. (U o‘g‘il bola.)',
      ['him', 'he', 'his'],
      0,
      'Fe’ldan keyin to‘ldiruvchi him.',
    ],
    ['___ is my teacher. (U ayol.)', ['Her', 'She', 'Hers'], 1, 'Ega o‘rnida she.'],
    ['They helped ___. (Bizga.)', ['we', 'our', 'us'], 2, 'To‘ldiruvchi shakli us.'],
    [
      'Who studies with speaker B?',
      ['Only Ali', 'Ali and Sara', 'Only Sara'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who helped speaker B yesterday?',
      ['Sara', 'Ali', 'Speaker A'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-59': [
    ['She lost ___ keys.', ['her', 'hers', 'she'], 0, 'Ot oldidan her keladi.'],
    ['We like ___ teacher.', ['us', 'our', 'ours'], 1, 'We ning egalik shakli our.'],
    ['They live with ___ parents.', ['them', 'theirs', 'their'], 2, 'Ot oldidan their keladi.'],
    [
      'What colour is speaker B’s bag?',
      ['Red', 'Blue', 'Black'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Where is Sara’s notebook?',
      ['On the desk', 'In the bag', 'On the chair'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
  'en-a1-u1-egi-60': [
    ['This is my book. It is ___.', ['mine', 'my', 'me'], 0, 'Ot takrorlanmasa mine ishlatiladi.'],
    [
      'Those are her shoes. They are ___.',
      ['her', 'hers', 'she'],
      1,
      'Mustaqil egalik olmoshi hers.',
    ],
    ['Is this ___? (Siznikimi?)', ['your', 'you', 'yours'], 2, 'Ot bo‘lmasa yours ishlatiladi.'],
    [
      'Who owns the notebook?',
      ['Ali', 'Speaker B', 'Speaker A'],
      1,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
    [
      'Who owns the blue pens?',
      ['Ali', 'Speaker B', 'A teacher'],
      0,
      'Tinglangan suhbat mazmuniga tayangan holda javob bering.',
    ],
  ],
};
