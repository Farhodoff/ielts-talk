# CARD_AUDIT.md — Fleshkarta matni auditi

Sana: 2026-12-05
Holat: ildiz sabab topildi va tuzatildi. Baza o'zgartirilmadi (quyida sababi bor).

---

## 1. Ildiz sabab

Fayl: `src/services/FlashcardService.ts`, funksiya `cleanJapaneseOcrText`.

Bu funksiya yaponcha OCR shovqinini tozalash uchun yozilgan, lekin uni chaqiruvchi
`sanitizeCardContent` **tilni hech qachon tekshirmasdan** har bir kartaga qo'llar edi:

```ts
// Eski kod
const cleanedFront = cleanJapaneseOcrText(front);   // ingliz kartasiga ham
...
const cleanedBack = cleanJapaneseOcrText(back);     // ingliz kartasiga ham
```

Ichidagi ikkita qoida ingliz matnini yeb tashlagan:

### 1a. `ccurate ( t) dj.` — ikkita qoida birlashib buzgan

| Qoida                                   | Kirish                | Chiqish               |
| --------------------------------------- | --------------------- | --------------------- |
| `.replace(/\([a-d]/gi, '（　t）')`      | `Accurate (adj.)`     | `Accurate （　t）j.)` |
| `.replace(/\)\s*$/g, '')`               | `Accurate （　t）j.)` | `Accurate （　t）j.`  |
| `.replace(/^[a-d]\s*/gi, '')` (g flagi) | `Accurate （　t）j.`  | `ccurate （　t）j.`   |

Birinchi harf `^[a-d]` qoidasi yegan: `A` → o'chdi. Qavs ichidagi `a` esa variantlar
belgisi deb olib, `（　t）` bilan almashtirildi. Natija: **`ccurate （　t）j.`**

### 1b. `niq` — global flag sababli

Qoida: `.replace(/^[a-d]\s*/gi, '')`. `g` flagi bilan `^` **har bir qator** uchun ishlaydi,
birinchi qator uchun emas. Back maydoni bir nechta qatordan iborat bo'lsa, har qatorning
birinchi harfi `a`/`A`/`b`/`B`/`c`/`C`/`d`/`D` bo'lsa, o'chib ketardi.

```
"Aniq, to'g'ri, xatosiz"  ->  "niq, to'g'ri, xatosiz"
```

### 1c. Yana bitta nuqson (test yozayotganda topildi)

```ts
// Eski kod
if (front.includes('買い物') || front.includes(' money') || front.match(/^\d+\s*た/)) {
```

`/^\d+\s*た/` yolg'iz kelgani uchun fronti raqam va "た" bilan boshlanadigan **har qanday**
yapon kartasi tanlab, karta butunlay "買い物" (xo'rdikorlik) gapiga almashtirilardi.
Masalan `6 たすけ` karta yo'qolib, o'rniga tasodifiy savol chiqardi.

---

## 2. Tuzatish

Fayl: `src/services/FlashcardService.ts`

1. **`hasJapaneseText()`** qo'shildi: hiragana, katakana, CJK va to'liq kenglikdagi
   bloklarni aniqlaydi.
2. **Ikkala chaqiruv ham shu funksiya bilan qoplandi.** Ingliz kartasiga OCR tozalashi
   endi umuman qo'llanilmaydi.
3. **`g` flagi olib tashlandi:** `/^[a-d]\s*/gi` → `/^[a-d]\s*/`. Faqat birinchi qator.
   Takrorlangan bir xil qoida (ikkita bir xil `\s+` jamlash) bittaga qisqartirildi.
4. **Bo'shliq testini toraytirildi:** avvalgi `/^\d+\s*た/` o'rniga aniq
   ` /^\d+\s*た\s*くさん\s*買\s*い\s*物/` va `money + ました` sharti.

Test: `src/services/__tests__/FlashcardServiceOcr.test.ts` — 17 test, hammasi o'tadi.

---

## 3. Decklarni tekshirish natijasi

Eski regexlar zamonaviy (fixlangan) karta ma'lumotiga qo'llanilgan natija.
Manba JSON'lar o'zi toza: `academic.json` da `"front": "Accurate"`, `"back": "Aniq, to'g'ri, xatosiz"`.

| Deck                            | Karta    | Buzilgan | Ulush    |
| ------------------------------- | -------- | -------- | -------- |
| `academic.json`                 | 539      | 235      | 44%      |
| `c1_c2.json`                    | 76       | 62       | 82%      |
| `makkar_2026_collocations.json` | 30       | 13       | 43%      |
| `oxford_3000_a1.json`           | 897      | 897      | **100%** |
| `oxford_3000_a2.json`           | 864      | 864      | **100%** |
| `oxford_3000_b1.json`           | 804      | 804      | **100%** |
| `oxford_3000_b2.json`           | 728      | 728      | **100%** |
| `phonetics_foundation.json`     | 10       | 5        | 50%      |
| `starter.json`                  | 1646     | 1329     | 81%      |
| **Jami**                        | **5594** | **4937** | **88%**  |

### Namunalar (manba → eski kod natijasi)

```
academic.json
  "Abandon"          -> "bandon"
  "Abstract"         -> "bstract"

c1_c2.json
  "Abandon hope"     -> "bandon hope"
  "Abiding interest" -> "biding interest"
  "Doimiy, so'nmas"  -> "oimiy, so'nmas"

makkar_2026_collocations.json
  "double-edged sword" -> "ouble-edged sword"
  "digital literacy"   -> "igital literacy"

oxford_3000_a2.json
  "ability (n.)" -> "bility (n."
```

Farq barcha o'zbek va ingliz kartalarida bir xil sababdan: so'zning birinchi harfi.
`a/A/b/B/c/C/d/D` bilan boshlangan so'zlar zarar ko'rgan, qolganlari (masalan
`fine`, `tired`) tasodifan butun qolgan.

---

## 4. Baza holati

**Production bazaga tegilmadi.** Sabab:

- `sanitizeCardContent` faqat **o'qish** yo'lida chaqiriladi (`fetchFlashcards`,
  248-qator), u natijani `sanitizedMerged` ga yozadi va shu massivni qaytaradi.
- Bazaga yozuvchi yo'l — `addFlashcardsBatch` (upsert) — `fetchFlashcards` chaqirilgandan
  **keyin** ishlaydi va toza deck ma'lumotidan oladi, tozalangan natijadan emas.
- Shuning uchun buzilgan matn bazaga **yozilmagan**: u har bir yuklashda qayta hisoblanadigan
  ekran artefakti bo'lgan.

**Tuzatish skripti kerak emas** — bazada tuzatishga arziydigan yozuv yo'q.
Agar keyinroq foydalanuvchi qo'lda kiritgan kartalarda buzilgan matn topilsa
(masalan front `ccurate` bilan boshlansa), quyidagicha tekshirish mumkin:

```sql
SELECT id, front, back FROM flashcards
WHERE front ~ '^(ccurate|bility|bandon|bstract|ouble|igital)'
   OR back ~ '^(niq|oimiy)';
```

Bu `SELECT` hech narsani o'zgartirmaydi. Takrorlash progressi (`interval`, `repetitions`,
`ease_factor`, `next_review_date`) bu tanlovga umuman tegmaydi.

---

## 5. Ingliz kartalarida yapon tugmasi

Almashtiruvchi `StudyModePage.tsx` da: `isJapanese` hisoblanadi (416-qator) va faqat
yapon bo'lsa `🇯🇵 JP (Yapon)` tugmasi chiqadi. Yapon belgisi front/back/mavzu nomidan
aniqlanadi, shuning uchun ingliz karta tozalangandan keyin yapon tugmasi chiqmasligi
kerak. Bu tuzatish bilan bog'liq: avval `（　t）` belgisi karta matniga qo'shilardi, u esa
`isJapanese` ni **yolg'oni** yoqadigan xom belgilardan biri edi (`\uff00-\uffef` orally).
Ya'ni buzilgan ingliz karta o'z-o'zidan "yapon" deb topilib, yapon tugmasini va yapon
ovozini olgan edi.

Bu test bilan qoplangan: `src/services/__tests__/FlashcardServiceOcr.test.ts` →
`never produces the "( t)" placeholder on an English card`.
