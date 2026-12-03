import json

B1_CARDS_100_199 = [
  {
    "front": "challenge (n.)",
    "back": "qiyinchilik, murakkab vazifa, sinov",
    "phonetic": "/ˈtʃæl.ɪndʒ/",
    "example": "Learning a new language is a big challenge, but it is very rewarding.",
    "exampleTranslation": "Yangi til o'rganish katta qiyinchilik, ammo natijasi juda quvonarli.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "champion (n.)",
    "back": "chempion, g'olib",
    "phonetic": "/ˈtʃæm.pi.ən/",
    "example": "The young chess player became the national champion last month.",
    "exampleTranslation": "Yosh shaxmatchi o'tgan oyda mamlakat chempioni bo'ldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "channel (n.)",
    "back": "kanal (televideniye yoki suv kanali); yo'nalish",
    "phonetic": "/ˈtʃæn.əl/",
    "example": "She switched to the news channel to watch the evening broadcast.",
    "exampleTranslation": "U kechki yangiliklar dasturini tomosha qilish uchun yangiliklar kanaliga oldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "chapter (n.)",
    "back": "bob, qism (kitobda)",
    "phonetic": "/ˈtʃæp.tər/",
    "example": "The final chapter of the textbook summarizes the entire course.",
    "exampleTranslation": "Darslikning so'nggi bobi butun kursni umumlashtiradi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "charge (n., v.)",
    "back": "to'lov; zaryad; haq olmoq; zaryadlamoq",
    "phonetic": "/tʃɑːdʒ/",
    "example": "The museum does not charge an entrance fee for university students.",
    "exampleTranslation": "Muzey universitet talabalaridan kirish to'lovini olmaydi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cheap (adv.)",
    "back": "arzon narxda, arzonga",
    "phonetic": "/tʃiːp/",
    "example": "You can travel cheap if you book your train tickets weeks in advance.",
    "exampleTranslation": "Poyezd chiptalarini bir necha hafta oldin bron qilsangiz, arzonga sayohat qilishingiz mumkin.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cheat (v., n.)",
    "back": "g'irromlik qilmoq, aldamoq; firibgar",
    "phonetic": "/tʃiːt/",
    "example": "Students who cheat during exams face serious academic penalties.",
    "exampleTranslation": "Imtihon paytida g'irromlik qilgan talabalar jiddiy akademik jazolarga duch keladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cheerful (adj.)",
    "back": "quvnoq, xushchaqchaq, kayfiyati ko'tarinki",
    "phonetic": "/ˈtʃɪə.fəl/",
    "example": "She greeted everyone with a cheerful smile every morning.",
    "exampleTranslation": "U har tong barchani xushchaqchaq tabassum bilan qarshi olardi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "chemical (adj., n.)",
    "back": "kimyoviy; kimyoviy modda",
    "phonetic": "/ˈkem.ɪ.kəl/",
    "example": "The factory stopped dumping hazardous chemical waste into the river.",
    "exampleTranslation": "Zavod daryoga xavfli kimyoviy chiqindilarni oqizishni to'xtatdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "chest (n.)",
    "back": "ko'krak qafasi; katta sandiq",
    "phonetic": "/tʃest/",
    "example": "He felt a sharp pain in his chest while running and stopped to rest.",
    "exampleTranslation": "Yugurayotganda ko'kragida o'tkir og'riq his qildi va dam olish uchun to'xtadi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "childhood (n.)",
    "back": "bolalik davri",
    "phonetic": "/ˈtʃaɪld.hʊd/",
    "example": "She spent most of her happy childhood in a quiet village near the mountains.",
    "exampleTranslation": "U baxtli bolaligining ko'p qismini tog' yaqinidagi sokin qishloqda o'tkazdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "claim (v., n.)",
    "back": "da'vo qilmoq, ta'kidlamoq; da'vo, talab",
    "phonetic": "/kleɪm/",
    "example": "Scientists claim that regular physical exercise improves memory retention.",
    "exampleTranslation": "Olimlar muntazam jismoniy mashqlar xotirani mustahkamlashini ta'kidlaydilar.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "clause (n.)",
    "back": "gap bo'lagi (grammatikada); modda, band (shartnomada)",
    "phonetic": "/klɔːz/",
    "example": "Carefully read every clause in the contract before signing it.",
    "exampleTranslation": "Shartnomani imzolashdan oldin undagi har bir bandni diqqat bilan o'qib chiqing.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "clear (v.)",
    "back": "tozalamoq, ochiq qilmoq; oydinlashtirmoq",
    "phonetic": "/klɪər/",
    "example": "Volunteers helped to clear the fallen branches from the road.",
    "exampleTranslation": "Ko'ngillilar yo'ldan yiqilgan shox-shabbalarni tozalashga yordam berishdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "clever (adj.)",
    "back": "aqlli, zukko, topqir",
    "phonetic": "/ˈklev.ər/",
    "example": "The clever engineer devised an energy-saving lighting system.",
    "exampleTranslation": "Zukko muhandis energiyani tejaydigan yoritish tizimini ishlab chiqdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "click (v., n.)",
    "back": "bosmoq (sichqonchani); chertish tovushi",
    "phonetic": "/klɪk/",
    "example": "Click on the download button to save the study notes to your computer.",
    "exampleTranslation": "O'quv konspektlarini kompyuteringizga saqlash uchun yuklab olish tugmasini bosing.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "client (n.)",
    "back": "mijoz, xaridor",
    "phonetic": "/ˈklaɪ.ənt/",
    "example": "The lawyer met with her client to discuss the legal strategy.",
    "exampleTranslation": "Advokat o'z mijozi bilan huquqiy strategiyani muhokama qilish uchun uchrashdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "climb (n.)",
    "back": "ko'tarilish, tirmashib chiqish; balandlikka yurish",
    "phonetic": "/klaɪm/",
    "example": "It was a steep climb to the summit, but the panoramic view was magnificent.",
    "exampleTranslation": "Cho'qqiga chiqish tik va mashaqqatli bo'ldi, ammo manzara ajoyib edi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "close (adv.)",
    "back": "yaqin, yaqinida",
    "phonetic": "/kləʊs/",
    "example": "Do not sit too close to the television screen when you study.",
    "exampleTranslation": "Dars qilayotganda televizor ekraniga juda yaqin o'tirmang.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cloth (n.)",
    "back": "mato, gazlama; latta",
    "phonetic": "/klɒθ/",
    "example": "Wipe the wooden table clean with a soft, damp cloth.",
    "exampleTranslation": "Yog'och stolni yumshoq va nam latta bilan tozalab arting.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "clue (n.)",
    "back": "ishora, dalil, kalit (muammoni yechish uchun)",
    "phonetic": "/kluː/",
    "example": "The detective searched the crime scene for any useful clue.",
    "exampleTranslation": "Izquvar voqea joyidan biron bir foydali dalil yoki ishora qidirdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "coach (v.)",
    "back": "shug'ullantirmoq, murabbiylik qilmoq, o'rgatmoq",
    "phonetic": "/kəʊtʃ/",
    "example": "She agreed to coach the junior basketball team three times a week.",
    "exampleTranslation": "U yoshlar basketbol jamoasiga haftasiga uch marta murabbiylik qilishga rozi bo'ldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "coal (n.)",
    "back": "ko'mir",
    "phonetic": "/kəʊl/",
    "example": "Many countries are gradually replacing coal with renewable solar energy.",
    "exampleTranslation": "Ko'plab davlatlar ko'mirni bosqichma-bosqich qayta tiklanuvchi quyosh energiyasiga almashtirmoqda.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "coin (n.)",
    "back": "tanga pul",
    "phonetic": "/kɔɪn/",
    "example": "He found an ancient bronze coin while digging in his garden.",
    "exampleTranslation": "U bog'ini qaziyotganda qadimiy bronza tanga topib oldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "collection (n.)",
    "back": "to'plam, kolleksiya",
    "phonetic": "/kəˈlek.ʃən/",
    "example": "The central library houses a magnificent collection of historic manuscripts.",
    "exampleTranslation": "Markaziy kutubxonada tarixiy qo'lyozmalarning ajoyib to'plami saqlanadi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "colored (adj.)",
    "back": "rangli",
    "phonetic": "/ˈkʌl.əd/",
    "example": "Children used brightly colored pencils to draw their family portraits.",
    "exampleTranslation": "Bolalar oilaviy rasmlarini chizish uchun yorqin rangli qalamlardan foydalanishdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "combine (v.)",
    "back": "birlashtirmoq, mujassamlashtirmoq",
    "phonetic": "/kəmˈbaɪn/",
    "example": "The modern course combines theoretical lectures with practical field exercises.",
    "exampleTranslation": "Zamonaviy kurs nazariy ma'ruzalarni amaliy dala mashg'ulotlari bilan birlashtiradi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "comment (v.)",
    "back": "fikr bildirmoq, izoh bermoq",
    "phonetic": "/ˈkɒm.ent/",
    "example": "The spokesperson refused to comment on the unverified news rumors.",
    "exampleTranslation": "Matbuot kotibi tasdiqlanmagan mish-mishlarga izoh berishdan bosh tortdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "commercial (adj., n.)",
    "back": "tijoratga oid, tijoriy; reklama roligi",
    "phonetic": "/kəˈmɜː.ʃəl/",
    "example": "The television commercial attracted thousands of potential customers.",
    "exampleTranslation": "Televizion reklama roligi minglab potentsial xaridorlarni jalb qildi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "commit (v.)",
    "back": "majburiyat olmoq, ahd qilmoq; sodir etmoq (jinoyat)",
    "phonetic": "/kəˈmɪt/",
    "example": "You must commit enough study time each day to pass the exam.",
    "exampleTranslation": "Imtihondan o'tish uchun har kuni yetarli dars vaqtini ajratishga ahd qilishingiz kerak.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "communication (n.)",
    "back": "muloqot, aloqa",
    "phonetic": "/kəˌmjuː.nɪˈkeɪ.ʃən/",
    "example": "Effective communication between team members ensures the project's success.",
    "exampleTranslation": "Jamoa a'zolari o'rtasidagi samarali muloqot loyihaning muvaffaqiyatini ta'minlaydi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "comparison (n.)",
    "back": "taqqoslash, qiyoslash",
    "phonetic": "/kəmˈpær.ɪ.sən/",
    "example": "In comparison with last year's figures, our profits have doubled.",
    "exampleTranslation": "O'tgan yilgi ko'rsatkichlar bilan taqqoslaganda, bizning daromadimiz ikki barobarga oshdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "competitive (adj.)",
    "back": "raqobatbardosh, bellashuvchan",
    "phonetic": "/kəmˈpet.ɪ.tɪv/",
    "example": "The company offers very competitive salaries to attract top specialists.",
    "exampleTranslation": "Kompaniya eng yaxshi mutaxassislarni jalb qilish uchun juda raqobatbardosh maosh taklif qiladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "competitor (n.)",
    "back": "raqobatchi, bellashuvchi",
    "phonetic": "/kəmˈpet.ɪ.tər/",
    "example": "Our main competitor lowered their prices by ten percent this week.",
    "exampleTranslation": "Asosiy raqobatchimiz bu hafta o'z narxlarini o'n foizga pasaytirdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "complaint (n.)",
    "back": "shikoyat, e'tiroz",
    "phonetic": "/kəmˈpleɪnt/",
    "example": "The customer filed an official complaint about the poor service.",
    "exampleTranslation": "Mijoz sifatsiz xizmat ko'rsatish bo'yicha rasmiy shikoyat kiritdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "complex (adj.)",
    "back": "murakkab, chalkash",
    "phonetic": "/ˈkɒm.pleks/",
    "example": "Economic policy is a complex topic that requires deep analysis.",
    "exampleTranslation": "Iqtisodiy siyosat chuqur tahlilni talab qiladigan murakkab mavzudir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "concentrate (v.)",
    "back": "diqqatni jamlamoq, e'tibor qaratmoq",
    "phonetic": "/ˈkɒn.sən.treɪt/",
    "example": "Please turn off your phone so that you can concentrate on your studies.",
    "exampleTranslation": "Darsingizga diqqatni jamlay olishingiz uchun telefoningizni o'chirib qo'ying.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "conclude (v.)",
    "back": "xulosa qilmoq, yakunlamoq",
    "phonetic": "/kənˈkluːd/",
    "example": "The speaker concluded her presentation with an inspiring message.",
    "exampleTranslation": "Ma'ruzachi o'z taqdimotini ilhomlantiruvchi so'zlar bilan yakunladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "conclusion (n.)",
    "back": "xulosa, yakun",
    "phonetic": "/kənˈkluː.ʒən/",
    "example": "In conclusion, hard work and consistency are the keys to mastery.",
    "exampleTranslation": "Xulosa qilib aytganda, mehnatsevarlik va izchillik mahoratning kalitidir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "confident (adj.)",
    "back": "o'ziga ishongan, ishonchi komil",
    "phonetic": "/ˈkɒn.fɪ.dənt/",
    "example": "She felt confident about her exam results because she had revised thoroughly.",
    "exampleTranslation": "U darslarni puxta takrorlagani sababli imtihon natijalariga to'liq ishonardi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "confirm (v.)",
    "back": "tasdiqlamoq",
    "phonetic": "/kənˈfɜːm/",
    "example": "Please check your inbox and confirm your flight reservation.",
    "exampleTranslation": "Iltimos, elektron pochtangizni tekshiring va parvoz broningizni tasdiqlang.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "confuse (v.)",
    "back": "adashmoq, chalkashtirib yubormoq",
    "phonetic": "/kənˈfjuːz/",
    "example": "Similar English grammar rules can easily confuse beginner students.",
    "exampleTranslation": "O'xshash ingliz tili grammatika qoidalari boshlang'ich talabalarni osonlikcha chalkashtirishi mumkin.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "confused (adj.)",
    "back": "boshi qotgan, chalkashib qolgan",
    "phonetic": "/kənˈfjuːzd/",
    "example": "I was confused by the complicated instructions on the packaging.",
    "exampleTranslation": "Qadoqdagi murakkab yo'riqnomani ko'rib boshim qotib qoldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "connection (n.)",
    "back": "bog'lanish, aloqa; munosabat",
    "phonetic": "/kəˈnek.ʃən/",
    "example": "A stable internet connection is required for online video lessons.",
    "exampleTranslation": "Onlayn video darslar uchun barqaror internet aloqasi talab qilinadi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "consequence (n.)",
    "back": "oqibat, natija",
    "phonetic": "/ˈkɒn.sɪ.kwəns/",
    "example": "Global warming is a direct consequence of environmental pollution.",
    "exampleTranslation": "Global isish atrof-muhit ifloslanishining bevosita oqibatidir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "consist (v.)",
    "back": "iborat bo'lmoq, tashkil topmoq (consist of)",
    "phonetic": "/kənˈsɪst/",
    "example": "The IELTS examination consists of four distinct sections.",
    "exampleTranslation": "IELTS imtihoni to'rtta alohida bo'limdan iborat.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "consume (v.)",
    "back": "iste'mol qilmoq; sarflamoq",
    "phonetic": "/kənˈsjuːm/",
    "example": "Modern electronic appliances consume far less electricity.",
    "exampleTranslation": "Zamonaviy elektron maishiy texnikalar ancha kam elektr energiyasini sarflaydi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "consumer (n.)",
    "back": "iste'molchi",
    "phonetic": "/kənˈsjuː.mər/",
    "example": "Consumer rights are protected by national trade regulations.",
    "exampleTranslation": "Iste'molchilar huquqlari milliy savdo qonunlari bilan himoyalangan.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "contact (n., v.)",
    "back": "aloqa; bog'lanmoq, aloqa o'rnatmoq",
    "phonetic": "/ˈkɒn.tækt/",
    "example": "You can contact our support team at any time via email.",
    "exampleTranslation": "Har qanday vaqtda elektron pochta orqali qo'llab-quvvatlash guruhimiz bilan bog'lanishingiz mumkin.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "container (n.)",
    "back": "idish, konteyner",
    "phonetic": "/kənˈteɪ.nər/",
    "example": "Keep the leftover soup in an airtight plastic container.",
    "exampleTranslation": "Ortib qolgan sho'rvani havo o'tkazmaydigan plastik idishda saqlang.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "content (n.)",
    "back": "mazmun, mundarija, tarkib",
    "phonetic": "/ˈkɒn.tent/",
    "example": "Check the table of contents to quickly find the relevant chapter.",
    "exampleTranslation": "Tegishli bobni tezda topish uchun mundarijani ko'rib chiqing.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "continuous (adj.)",
    "back": "uzluksiz, to'xtovsiz, davomiy",
    "phonetic": "/kənˈtɪn.ju.əs/",
    "example": "Mastering a foreign language requires continuous practice and perseverance.",
    "exampleTranslation": "Chet tilini puxta o'rganish uzluksiz mashq va sabr-toqatni talab qiladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "contrast (n., v.)",
    "back": "qarama-qarshilik, farq; taqqoslab farqlamoq",
    "phonetic": "/ˈkɒn.trɑːst/",
    "example": "There is a sharp contrast between modern skyscrapers and old historic homes.",
    "exampleTranslation": "Zamonaviy osmono'par binolar va eski tarixiy uylar o'rtasida keskin farq bor.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "convenient (adj.)",
    "back": "qulay, oson",
    "phonetic": "/kənˈviː.ni.ənt/",
    "example": "Living near the subway station is exceptionally convenient for commuters.",
    "exampleTranslation": "Metro bekati yaqinida yashash ishga qatnovchilar uchun juda qulay.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "convince (v.)",
    "back": "ishontirmoq, ko'ndirmoq",
    "phonetic": "/kənˈvɪns/",
    "example": "Her well-researched arguments managed to convince the entire committee.",
    "exampleTranslation": "Uning puxta dalillari butun qo'mitani ishontirishga muvaffaq bo'ldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cool (v.)",
    "back": "sovutmoq, sovumoq; bosilmoq",
    "phonetic": "/kuːl/",
    "example": "Let the hot pie cool down on the counter before slicing it.",
    "exampleTranslation": "Issiq pirogni kesishdan oldin oshxona stolida sovishiga qo'yib bering.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "corn (n.)",
    "back": "makkajo'xori; don",
    "phonetic": "/kɔːn/",
    "example": "Farmers in this fertile valley harvest fresh corn every autumn.",
    "exampleTranslation": "Bu unumdor vodiydagi fermerlar har kuzda yangi makkajo'xori yig'ib olishadi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "costume (n.)",
    "back": "kostyum, libos (milliy yoki sahna libosi)",
    "phonetic": "/ˈkɒs.tjuːm/",
    "example": "Dancers wore vibrant traditional Uzbek costumes during the festival.",
    "exampleTranslation": "Raqqosalari festival davomida yorqin o'zbek milliy liboslarini kiyishdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cotton (n.)",
    "back": "paxta; paxta matosi",
    "phonetic": "/ˈkɒt.ən/",
    "example": "This comfortable summer shirt is made of pure cotton.",
    "exampleTranslation": "Ushbu qulay yozgi ko'ylak sof paxtadan tayyorlangan.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "count (n.)",
    "back": "hisob, sanash",
    "phonetic": "/kaʊnt/",
    "example": "The final vote count showed a clear victory for the young candidate.",
    "exampleTranslation": "Ovoz berishning yakuniy hisobi yosh nomzodning aniq g'alabasini ko'rsatdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "countryside (n.)",
    "back": "qishloq joy, shahar tashqarisi",
    "phonetic": "/ˈkʌn.tri.saɪd/",
    "example": "They spent a peaceful weekend hiking through the green countryside.",
    "exampleTranslation": "Ular osoyishta dam olish kunini yashil qishloq tabiati bo'ylab piyoda sayr qilib o'tkazdilar.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "court (n.)",
    "back": "sud mahkamasi; maydoncha (tennis, basketbol)",
    "phonetic": "/kɔːt/",
    "example": "The dispute was resolved in a civil court after months of negotiations.",
    "exampleTranslation": "Bir necha oylik muzokaralardan so'ng nizo fuqarolik sudida hal qilindi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cover (n.)",
    "back": "muqova, qopqoq; pana, boshpana",
    "phonetic": "/ˈkʌv.ər/",
    "example": "The colorful book cover immediately caught the reader's attention.",
    "exampleTranslation": "Kitobning rang-barang muqovasi o'quvchining e'tiborini darhol tortdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "covered (adj.)",
    "back": "qoplangan, yopilgan",
    "phonetic": "/ˈkʌv.əd/",
    "example": "The mountain peaks remained covered with white snow throughout spring.",
    "exampleTranslation": "Tog' cho'qqilari bahor bo'yi oppoq qor bilan qoplanib turdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cream (adj.)",
    "back": "qaymoqrang, och sarg'ish",
    "phonetic": "/kriːm/",
    "example": "She chose elegant cream curtains for the sunny living room.",
    "exampleTranslation": "U quyoshli mehmonxona uchun nafis qaymoqrang pardalarni tanladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "criminal (adj.)",
    "back": "jinoiy, jinoyatga oid",
    "phonetic": "/ˈkrɪm.ɪ.nəl/",
    "example": "The police launched a full investigation into his criminal activities.",
    "exampleTranslation": "Politsiya uning jinoiy faoliyati bo'yicha to'liq tekshiruv boshladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cruel (adj.)",
    "back": "shafqatsiz, berahm",
    "phonetic": "/ˈkruː.əl/",
    "example": "It is cruel and unacceptable to mistreat domestic animals.",
    "exampleTranslation": "Xonaki hayvonlarga shafqatsiz munosabatda bo'lish mutlaqo qabul qilib bo'lmas holatdir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cultural (adj.)",
    "back": "madaniy",
    "phonetic": "/ˈkʌl.tʃər.əl/",
    "example": "The international festival celebrates the rich cultural diversity of our world.",
    "exampleTranslation": "Xalqaro festival dunyomizning boy madaniy xilma-xilligini nishonlaydi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cupboard (n.)",
    "back": "oshxona shkafi, javon",
    "phonetic": "/ˈkʌb.əd/",
    "example": "Please put the clean plates and bowls back into the cupboard.",
    "exampleTranslation": "Toza laganlar va piyolalarni yana shkafga joylab qo'ying.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "currency (n.)",
    "back": "valyuta, pul birligi",
    "phonetic": "/ˈkʌr.ən.si/",
    "example": "You can exchange foreign currency at the airport bank counter.",
    "exampleTranslation": "Siz chet el valyutasini aeroportdagi bank shoxobchasida almashtirishingiz mumkin.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "current (adj.)",
    "back": "hozirgi, ayni paytdagi",
    "phonetic": "/ˈkʌr.ənt/",
    "example": "Under current rules, visitors must show valid identification at the entrance.",
    "exampleTranslation": "Hozirgi qoidalarga ko'ra, tashrif buyuruvchilar kiraverishda shaxsni tasdiqlovchi hujjat ko'rsatishlari kerak.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "currently (adv.)",
    "back": "hozirda, ayni damda",
    "phonetic": "/ˈkʌr.ənt.li/",
    "example": "The construction crew is currently building a new bridge over the river.",
    "exampleTranslation": "Qurilish brigadasi hozirda daryo ustidan yangi ko'prik barpo etmoqda.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "curtain (n.)",
    "back": "parda",
    "phonetic": "/ˈkɜː.tən/",
    "example": "She opened the bedroom curtain to let the morning sunlight in.",
    "exampleTranslation": "U xonaga tonggi quyosh nuri kirishi uchun yotoqxona pardasini ochdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "custom (n.)",
    "back": "urf-odat, an'ana",
    "phonetic": "/ˈkʌs.təm/",
    "example": "Removing your shoes before entering a home is a respectful local custom.",
    "exampleTranslation": "Uyga kirishdan oldin poyabzalni yechish hurmatli mahalliy urf-odatdir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "cut (n.)",
    "back": "kesik, jarohat; qisqartirish, pasaytirish",
    "phonetic": "/kʌt/",
    "example": "The government announced a significant tax cut for small business owners.",
    "exampleTranslation": "Hukumat kichik biznes egalari uchun soliqlarning sezilarli darajada qisqartirilishini e'lon qildi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "daily (adv.)",
    "back": "har kuni, kunlik ravishda",
    "phonetic": "/ˈdeɪ.li/",
    "example": "Practicing speaking daily will dramatically improve your fluency.",
    "exampleTranslation": "Har kuni so'zlashishni mashq qilish ravonligingizni keskin darajada oshiradi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "damage (n., v.)",
    "back": "zarar, ziyon; zarar yetkazmoq",
    "phonetic": "/ˈdæm.ɪdʒ/",
    "example": "The storm caused extensive damage to residential roofs across the town.",
    "exampleTranslation": "Bo'ron butun shahar bo'ylab turar-joy tomlariga katta zarar yetkazdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "deal (n.)",
    "back": "kelishuv, bitim, shartnoma",
    "phonetic": "/diːl/",
    "example": "The two trading companies signed a major partnership deal yesterday.",
    "exampleTranslation": "Ikki savdo kompaniyasi kecha yirik hamkorlik bitimini imzoladi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "decade (n.)",
    "back": "o'n yillik, o'n yil",
    "phonetic": "/ˈdek.eɪd/",
    "example": "Over the past decade, solar technology has advanced at an incredible pace.",
    "exampleTranslation": "O'tgan o'n yillikda quyosh texnologiyasi aql bovar qilmas darajada rivojlandi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "deep (adv.)",
    "back": "chuqur, ichkariga",
    "phonetic": "/diːp/",
    "example": "They traveled deep into the pine forest to find quiet camping grounds.",
    "exampleTranslation": "Ular sokin lager joyini topish uchun qarag'ay o'rmonining ichkarisiga qarab yo'l oldilar.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "define (v.)",
    "back": "ta'riflamoq, aniq belgilamoq",
    "phonetic": "/dɪˈfaɪn/",
    "example": "Dictionaries clearly define the meaning and proper usage of words.",
    "exampleTranslation": "Lug'atlar so'zlarning ma'nosi va to'g'ri qo'llanilishini aniq ta'riflab beradi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "definite (adj.)",
    "back": "aniq, muayyan, qat'iy",
    "phonetic": "/ˈdef.ɪ.nət/",
    "example": "We need a definite answer by tomorrow morning to finalize the plans.",
    "exampleTranslation": "Rejalarni yakunlash uchun bizga ertaga ertalabgacha aniq javob kerak.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "definition (n.)",
    "back": "ta'rif, izoh",
    "phonetic": "/ˌdef.ɪˈnɪʃ.ən/",
    "example": "The teacher gave an easy-to-understand definition of the grammatical concept.",
    "exampleTranslation": "O'qituvchi grammatik tushunchaga tushunishi oson bo'lgan ta'rif berdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "deliver (v.)",
    "back": "yetkazib bermoq, topshirmoq; nutq so'zlamoq",
    "phonetic": "/dɪˈlɪv.ər/",
    "example": "The courier promised to deliver the parcel before lunchtime today.",
    "exampleTranslation": "Kuryer posilkani bugun tushlikkacha yetkazib berishga va'da berdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "departure (n.)",
    "back": "jo'nab ketish, jo'nash",
    "phonetic": "/dɪˈpɑː.tʃər/",
    "example": "Passengers gathered in the departure lounge waiting for boarding to commence.",
    "exampleTranslation": "Yo'lovchilar samolyotga chiqish boshlanishini kutib, jo'nash zaliga to'planishdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "despite (prep.)",
    "back": "qaramasdan, qaramay",
    "phonetic": "/dɪˈspaɪt/",
    "example": "Despite the heavy rain, all runners completed the marathon with enthusiasm.",
    "exampleTranslation": "Kuchli yomg'irga qaramasdan, barcha yuguruvchilar marafoni katta g'ayrat bilan yakunladilar.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "destination (n.)",
    "back": "manzil, boradigan joy",
    "phonetic": "/ˌdes.tɪˈneɪ.ʃən/",
    "example": "Samarkand is a popular travel destination for international tourists.",
    "exampleTranslation": "Samarqand xalqaro sayyohlar uchun mashhur sayohat manzilidir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "determine (v.)",
    "back": "aniqlamoq; qat'iy qaror qilmoq",
    "phonetic": "/dɪˈtɜː.mɪn/",
    "example": "Your attitude and study habits determine your success in exams.",
    "exampleTranslation": "Sizning munosabatingiz va o'rganish odatlaringiz imtihonlardagi muvaffaqiyatingizni belgilaydi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "determined (adj.)",
    "back": "qat'iyatli, irodasi kuchli",
    "phonetic": "/dɪˈtɜː.mɪnd/",
    "example": "He was determined to earn a Band 8 score on his IELTS test.",
    "exampleTranslation": "U IELTS imtihonidan 8 ball olishga qat'iy qaror qilgan edi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "development (n.)",
    "back": "rivojlanish, taraqqiyot",
    "phonetic": "/dɪˈvel.əp.mənt/",
    "example": "Economic development depends heavily on modern education and infrastructure.",
    "exampleTranslation": "Iqtisodiy rivojlanish ko'p jihatdan zamonaviy ta'lim va infratuzilmaga bog'liq.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "diagram (n.)",
    "back": "diagramma, chizma",
    "phonetic": "/ˈdaɪ.ə.ɡræm/",
    "example": "The scientific diagram explains how solar panels convert light into power.",
    "exampleTranslation": "Ilmiy diagramma quyosh panellari yorug'likni qanday qilib elektrga aylantirishini tushuntiradi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "diamond (n.)",
    "back": "olmos; romb shakli",
    "phonetic": "/ˈdaɪə.mənd/",
    "example": "A diamond is one of the hardest natural minerals found on Earth.",
    "exampleTranslation": "Olmos Yer yuzida topiladigan eng qattiq tabiiy minerallardan biridir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "difficulty (n.)",
    "back": "qiyinchilik, mushkullik",
    "phonetic": "/ˈdɪf.ɪ.kəl.ti/",
    "example": "She overcame every difficulty with persistent hard work and optimism.",
    "exampleTranslation": "U har qanday qiyinchilikni qat'iy mehnat va nekbinlik bilan yengib o'tdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "direct (v., adv.)",
    "back": "yo'naltirmoq, boshqarmoq; to'g'ridan-to'g'ri",
    "phonetic": "/daɪˈrekt/",
    "example": "The officer helped direct traffic away from the flooded intersection.",
    "exampleTranslation": "Ofitser transport harakatini suv bosgan chorrahadan boshqa tomonga yo'naltirishga yordam berdi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "directly (adv.)",
    "back": "to'g'ridan-to'g'ri, bevosita",
    "phonetic": "/daɪˈrekt.li/",
    "example": "If you have questions, please speak directly to the academic coordinator.",
    "exampleTranslation": "Savollaringiz bo'lsa, iltimos, to'g'ridan-to'g'ri akademik koordinatordan so'rang.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "dirt (n.)",
    "back": "loy, chang, kir",
    "phonetic": "/dɜːt/",
    "example": "His boots were covered in thick dirt after hiking across the wet muddy trail.",
    "exampleTranslation": "Nam, loyqa so'qmoq bo'ylab piyoda yurgach, uning botinkalari qalin loyga bulg'andi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "disadvantage (n.)",
    "back": "kamchilik, noqulaylik, salbiy tomon",
    "phonetic": "/ˌdɪs.ədˈvɑːn.tɪdʒ/",
    "example": "One major disadvantage of living far from downtown is the lengthy daily commute.",
    "exampleTranslation": "Shahar markazidan uzoqda yashashning asosiy noqulayligi har kungi uzoq yo'ldir.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "disappointed (adj.)",
    "back": "hafsalasi pir bo'lgan, ko'ngli qolgan",
    "phonetic": "/ˌdɪs.əˈpɔɪn.tɪd/",
    "example": "He was disappointed that the concert had to be cancelled due to rain.",
    "exampleTranslation": "U konsert yomg'ir tufayli bekor qilinganidan hafsalasi pir bo'ldi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "disappointing (adj.)",
    "back": "ko'ngilni qoldiradigan, hafsalani pir qiluvchi",
    "phonetic": "/ˌdɪs.əˈpɔɪn.tɪŋ/",
    "example": "The team's disappointing match result motivated them to train much harder.",
    "exampleTranslation": "Jamoaning hafsalani pir qiluvchi o'yin natijasi ularni yanada ko'proq mashq qilishga undadi.",
    "category": "Oxford 3000 B1"
  },
  {
    "front": "discount (n.)",
    "back": "chegirma",
    "phonetic": "/ˈdɪs.kaʊnt/",
    "example": "University students receive a twenty percent discount on public transport tickets.",
    "exampleTranslation": "Universitet talabalari jamoat transporti chiptalariga yigirma foizlik chegirma oladilar.",
    "category": "Oxford 3000 B1"
  }
]

def run():
    with open('src/data/decks/oxford_3000_b1.json', 'r', encoding='utf-8') as f:
        cards = json.load(f)
    
    assert len(cards) == 804, f"Expected 804 cards, got {len(cards)}"
    assert len(B1_CARDS_100_199) == 100, f"Expected 100 cards, got {len(B1_CARDS_100_199)}"
    
    for i, new_card in enumerate(B1_CARDS_100_199):
        idx = 100 + i
        cards[idx] = new_card
        
    with open('src/data/decks/oxford_3000_b1.json', 'w', encoding='utf-8') as f:
        json.dump(cards, f, ensure_ascii=False, indent=2)
        
    print(f"Successfully updated cards 100-199 in oxford_3000_b1.json. Total cards: {len(cards)}")

if __name__ == '__main__':
    run()
