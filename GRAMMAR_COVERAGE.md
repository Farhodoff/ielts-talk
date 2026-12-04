# Grammar Coverage — IELTS Talk

Generated from `src/data/ielts/ielts_grammar_data.ts` (`IELTS_GRAMMAR_DATABASE`).
Every figure below is read out of the database at generation time, not typed by hand.
No book text is reproduced here — only ids, unit numbers, levels and quiz counts.

Regenerate with `npx tsx scripts/generate-grammar-coverage.ts`.

## Summary

- **Total topics: 76**
- Topics with a Murphy unit number in the id: **46**
- Topics with an `ielts_*` id (no Murphy unit number): **30**
- Level split: A1 35, A2 9, B1 10, B2 10, C1 12
- Quiz questions per topic: 10 → 10 topics
- Total quiz questions across all topics: **760**

## All 76 topics

`Unit (id)` is the Murphy unit parsed from the topic id. `Unit (title)` is the unit number
the topic's own title states. After the N1 fix the two agree everywhere; the column is
kept so a future drift shows up here.

|   # | Topic id                                      | Unit (id) | Unit (title) | Level | Quiz | Title                                                                                            |
| --: | --------------------------------------------- | --------: | -----------: | ----- | ---: | ------------------------------------------------------------------------------------------------ |
|   1 | `murphy_u01_am_is_are`                        |         1 |            1 | A1    |   10 | Unit 1: am / is / are (To Be — Darak Gaplar)                                                     |
|   2 | `murphy_u02_am_is_are_questions`              |         2 |            2 | A1    |   10 | Unit 2: am / is / are (Savollar va Inkor Shakllari)                                              |
|   3 | `murphy_u03_present_continuous`               |         3 |            3 | A1    |   10 | Unit 3: I am doing (Present Continuous — Hozirgi Davomli Zamon)                                  |
|   4 | `murphy_u04_present_continuous_questions`     |         4 |            4 | A1    |   10 | Unit 4: Are you doing? (Present Continuous Savollari)                                            |
|   5 | `murphy_u05_present_simple`                   |         5 |            5 | A1    |   10 | Unit 5: I do / work / like etc. (Present Simple — Hozirgi Oddiy Zamon)                           |
|   6 | `murphy_u06_present_simple_negative`          |         6 |            6 | A1    |   10 | Unit 6: I don't ... (Present Simple Inkor Shakli)                                                |
|   7 | `murphy_u07_present_simple_questions`         |         7 |            7 | A1    |   10 | Unit 7: Do you ... ? (Present Simple Savollari)                                                  |
|   8 | `murphy_u08_present_continuous_vs_simple`     |         8 |            8 | A1    |   10 | Unit 8: I am doing and I do (Continuous va Simple Taqqoslash & Statik Fe'llar)                   |
|   9 | `murphy_u09_have_have_got`                    |         9 |            9 | A1    |   10 | Unit 9: I have ... / I've got ... (Egalik Ifodalash)                                             |
|  10 | `murphy_u10_was_were`                         |        10 |           10 | A1    |   10 | Unit 10: was / were (To Be ning O'tgan Zamoni)                                                   |
|  11 | `murphy_u11_past_simple_regular_irregular`    |        11 |           11 | A1    |   10 | Unit 11: worked / got / went etc. (Past Simple — O'tgan Oddiy Zamon)                             |
|  12 | `murphy_u12_past_simple_negative_questions`   |        12 |           12 | A1    |   10 | Unit 12: I didn't ... Did you ... ? (Past Simple Inkor va Savol)                                 |
|  13 | `murphy_u13_past_continuous`                  |        13 |           13 | A1    |   10 | Unit 13: I was doing (Past Continuous — O'tgan Davomli Zamon)                                    |
|  14 | `murphy_u14_past_continuous_and_simple`       |        14 |           14 | A1    |   10 | Unit 14: I was doing and I did (Past Continuous va Past Simple Kesishuvi)                        |
|  15 | `murphy_u15_present_perfect_1`                |        15 |           15 | A1    |   10 | Unit 15: I have done (Present Perfect 1 — Hozirgi Tugallangan Zamon)                             |
|  16 | `murphy_u16_present_perfect_just_already_yet` |        16 |           16 | A1    |   10 | Unit 16: I've just ... I've already ... I haven't ... yet (Present Perfect 2)                    |
|  17 | `murphy_u17_present_perfect_have_you_ever`    |        17 |           17 | A1    |   10 | Unit 17: Have you ever ... ? (Present Perfect 3 — Hayotiy Tajriba)                               |
|  18 | `murphy_u18_present_perfect_how_long`         |        18 |           18 | A1    |   10 | Unit 18: How long have you ... ? (Present Perfect 4 — Davomiylik)                                |
|  19 | `murphy_u19_for_since_ago`                    |        19 |           19 | A1    |   10 | Unit 19: for / since / ago (Vaqt Ko'rsatkichlari Farqi)                                          |
|  20 | `murphy_u20_present_perfect_vs_past_simple`   |        20 |           20 | A1    |   10 | Unit 20: I have done and I did (Present Perfect va Past Simple Taqqoslash)                       |
|  21 | `murphy_u21_passive_voice_1`                  |        21 |           21 | A2    |   10 | Unit 21: is done / was done (Passive Voice 1 — Majhul Nisbat)                                    |
|  22 | `murphy_u31_can_could`                        |        31 |           31 | A1    |   10 | Unit 31: can / could (Qobiliyat va Iltimoslar)                                                   |
|  23 | `murphy_u33_should`                           |        33 |           33 | A1    |   10 | Unit 33: should (Maslahat va Tavsiya)                                                            |
|  24 | `murphy_u34_have_to`                          |        34 |           34 | A1    |   10 | Unit 34: I have to ... (Majburiyat va Shartlik)                                                  |
|  25 | `murphy_u35_would_like`                       |        35 |           35 | A1    |   10 | Unit 35: Would you like ... ? / I'd like ... (Xushmuomala Taklif va Istak)                       |
|  26 | `murphy_u36_there_is_there_are`               |        36 |           36 | A1    |   10 | Unit 36: there is / there are (Mavjudlik va Borlik)                                              |
|  27 | `murphy_u38_it_pronoun`                       |        38 |           38 | A1    |   10 | Unit 38: It ... (Vaqt, Ob-havo, Masofa va Holat)                                                 |
|  28 | `murphy_u58_pronouns`                         |        58 |           58 | A1    |   10 | Unit 58: I/me, he/him, they/them etc. (Kishilik va To'ldiruvchi Olmoshlar)                       |
|  29 | `murphy_u59_possessives`                      |        59 |           59 | A1    |   10 | Unit 59: my/his/their & mine/yours (Egalik Sifatlari va Olmoshlari)                              |
|  30 | `murphy_u64_a_an_the`                         |        64 |           64 | A1    |   10 | Unit 64: a / an va the (Artikllar Asoslari)                                                      |
|  31 | `murphy_u73_this_that_these_those`            |        73 |           73 | A1    |   10 | Unit 73: this / that / these / those (Ko'rsatish Olmoshlari)                                     |
|  32 | `murphy_u86_comparatives`                     |        86 |           86 | A1    |   10 | Unit 86: old/older, expensive / more expensive (Sifat Darajalari — Qiyosiy)                      |
|  33 | `murphy_u89_superlatives`                     |        89 |           89 | A1    |   10 | Unit 89: the oldest / the most expensive (Sifat Darajalari — Orttirma)                           |
|  34 | `murphy_u96_prepositions_time`                |        96 |           96 | A1    |   10 | Unit 96: at 8 o'clock, on Monday, in April (Vaqt Predloglari: at, on, in)                        |
|  35 | `murphy_u99_prepositions_place`               |        99 |           99 | A1    |   10 | Unit 99: in / at / on (Joy Predloglari)                                                          |
|  36 | `murphy_u109_conjunctions`                    |       109 |          109 | A1    |   10 | Unit 109: and, but, or, so, because (Asosiy Bog'lovchilar)                                       |
|  37 | `ielts_a2_01_past_continuous_vs_simple`       |         — |            — | A2    |   10 | IELTS Unit 41: Past Continuous vs Past Simple (O'tmishdagi Hikoyalar & Kesishuvlar)              |
|  38 | `ielts_a2_02_present_perfect_experience`      |         — |            — | A2    |   10 | IELTS Unit 42: Present Perfect (just, already, yet, ever, never)                                 |
|  39 | `ielts_a2_03_future_forms`                    |         — |            — | A2    |   10 | IELTS Unit 43: Future Intentions & Predictions (will vs be going to vs V-ing)                    |
|  40 | `ielts_a2_04_modals_ability_advice`           |         — |            — | A2    |   10 | IELTS Unit 44: Modals of Ability & Advice (can, could, should, may)                              |
|  41 | `ielts_a2_05_comparatives_superlatives`       |         — |            — | A2    |   10 | IELTS Unit 45: Comparatives & Superlatives in Data Comparison                                    |
|  42 | `ielts_a2_06_quantifiers_countability`        |         — |            — | A2    |   10 | IELTS Unit 46: Countable vs Uncountable Nouns & Quantifiers                                      |
|  43 | `ielts_a2_07_defining_relative_clauses`       |         — |            — | A2    |   10 | IELTS Unit 47: Defining Relative Clauses (who, which, that, where)                               |
|  44 | `ielts_a2_08_first_conditional`               |         — |            — | A2    |   10 | IELTS Unit 48: First Conditional & Future Reality (If + present, will + V)                       |
|  45 | `ielts_b1_01_second_conditional`              |         — |            — | B1    |   10 | IELTS Unit 49: Second Conditional (Hypothetical Situations)                                      |
|  46 | `ielts_b1_02_third_conditional`               |         — |            — | B1    |   10 | IELTS Unit 50: Third Conditional (Past Regrets & Unreal Past)                                    |
|  47 | `ielts_b1_03_mixed_conditionals`              |         — |            — | B1    |   10 | IELTS Unit 51: Mixed Conditionals (Past Cause, Present Effect)                                   |
|  48 | `ielts_b1_04_used_to_be_used_to`              |         — |            — | B1    |   10 | IELTS Unit 52: Used to, Would vs Be/Get used to                                                  |
|  49 | `ielts_b1_05_modals_deduction_present_past`   |         — |            — | B1    |   10 | IELTS Unit 53: Modals of Deduction (must, can't, might, must have done)                          |
|  50 | `ielts_b1_06_passive_modals_perfect`          |         — |            — | B1    |   10 | IELTS Unit 54: Passive Voice with Modals & Perfect Tenses                                        |
|  51 | `ielts_b1_07_reported_speech_indirect`        |         — |            — | B1    |   10 | IELTS Unit 55: Reported Speech & Academic Sourcing                                               |
|  52 | `ielts_b1_08_gerunds_vs_infinitives`          |         — |            — | B1    |   10 | IELTS Unit 56: Gerunds vs Infinitives in Complex Sentences                                       |
|  53 | `ielts_b1_09_cohesion_concession`             |         — |            — | B1    |   10 | IELTS Unit 57: Cohesive Devices & Concession (Although, Despite, In spite of)                    |
|  54 | `ielts_b2_01_adverbial_clauses`               |         — |            — | B2    |   10 | IELTS Unit 58: Complex Adverbial Clauses (Reason, Purpose, Result, Concession)                   |
|  55 | `ielts_b2_02_advanced_relatives_prep`         |         — |            — | B2    |   10 | IELTS Unit 59: Non-defining Relative Clauses with Prepositions (in which, to whom)               |
|  56 | `ielts_b2_03_future_continuous_perfect`       |         — |            — | B2    |   10 | IELTS Unit 60: Future Continuous & Future Perfect in Data Forecasting                            |
|  57 | `ielts_b2_04_unreal_past_wishes`              |         — |            — | B2    |   10 | IELTS Unit 61: Unreal Past & Hypothetical Desires (I wish, If only, It's time)                   |
|  58 | `ielts_b2_05_passive_reporting_verbs`         |         — |            — | B2    |   10 | IELTS Unit 62: Passive Reporting Structures (It is widely argued that..., Subject is said to...) |
|  59 | `ielts_b2_06_participle_clauses_economy`      |         — |            — | B2    |   10 | IELTS Unit 63: Participle Clauses for Sentence Economy & Variety                                 |
|  60 | `ielts_b2_07_double_comparatives`             |         — |            — | B2    |   10 | IELTS Unit 64: Double Comparatives for Correlative Trends                                        |
|  61 | `ielts_b2_08_academic_quantifiers_data`       |         — |            — | B2    |   10 | IELTS Unit 65: Advanced Quantifiers & Data Approximation in Task 1                               |
|  62 | `ielts_b2_09_causative_structures`            |         — |            — | B2    |   10 | IELTS Unit 66: Causative Structures (Have/Get something done & Make/Let)                         |
|  63 | `ielts_c1_01_ellipsis_substitution`           |         — |            — | C1    |   10 | IELTS Unit 67: Ellipsis and Substitution in Cohesive Discourse                                   |
|  64 | `ielts_c1_02_fronting_topicalisation`         |         — |            — | C1    |   10 | IELTS Unit 68: Fronting & Topicalisation for Academic Salience                                   |
|  65 | `ielts_c1_03_prepositional_collocations`      |         — |            — | C1    |   10 | IELTS Unit 69: Advanced Prepositional Collocations in Academic Writing                           |
|  66 | `ielts_c1_04_complex_participle_reduction`    |         — |            — | C1    |   10 | IELTS Unit 70: Complex Gerundial & Participle Reductions                                         |
|  67 | `murphy_u33_inversion_emphasis`               |        33 |            — | C1    |   10 | Advanced: Inversion for Emphasis (Not only did..., Seldom have...)                               |
|  68 | `murphy_u34_participle_clauses`               |        34 |            — | C1    |   10 | Advanced: Participle Clauses (Active & Passive Reduction)                                        |
|  69 | `murphy_u35_cleft_sentences`                  |        35 |            — | C1    |   10 | Advanced: Cleft Sentences (What concerns scholars is..., It is X that...)                        |
|  70 | `murphy_u36_academic_nominalisation`          |        36 |            — | C1    |   10 | Advanced: Academic Nominalisation (Transforming Verbs into Nouns)                                |
|  71 | `murphy_u37_inverted_conditionals`            |        37 |            — | C1    |   10 | Advanced: Inverted Conditionals (Had we acted..., Were governments to...)                        |
|  72 | `murphy_u38_first_second_conditionals`        |        38 |            — | B1    |   10 | Advanced: Conditionals 1 & 2 (If I study..., If I had...)                                        |
|  73 | `murphy_u38_impersonal_reporting_passives`    |        38 |            — | C1    |   10 | Advanced: Impersonal Reporting Passives (It is contended that..., X is estimated to...)          |
|  74 | `murphy_u39_advanced_concession`              |        39 |            — | C1    |   10 | Advanced: Advanced Concession & Contrast (Notwithstanding..., Albeit...)                         |
|  75 | `murphy_u40_relative_clauses`                 |        40 |            — | B2    |   10 | Advanced: Relative Clauses (who, which, that, whose)                                             |
|  76 | `murphy_u40_subjunctive_mood`                 |        40 |            — | C1    |   10 | Advanced: Subjunctive Mood & Formal Mandates (It is imperative that... be done)                  |

## Missing Murphy unit numbers

Unit numbers present in ids: **39 distinct** values, from 1 to 109.
Missing in the range 1–109: **70** units.

```
22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 60, 61, 62, 63, 65, 66, 67, 68, 69, 70, 71, 72, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 87, 88, 90, 91, 92, 93, 94, 95, 97, 98, 100, 101, 102, 103, 104, 105, 106, 107, 108
```

Unit numbers used by more than one topic: **none**.
N1 relabelled the advanced and IELTS topics that were reusing a book unit number, so a
unit number now identifies exactly one topic.

## Unit number mismatch (id vs title)

**0 of 46** Murphy-id topics state a different unit number in
their title than the one in their id.

The N1 fix aligned every visible `Unit N:` prefix with the unit in the id, so nothing
that orders topics by id unit number can disagree with what a learner reads on screen.

## Coverage by level

| Level     | Topics | Quiz questions |
| --------- | -----: | -------------: |
| A1        |     35 |            350 |
| A2        |      9 |             90 |
| B1        |     10 |            100 |
| B2        |     10 |            100 |
| C1        |     12 |            120 |
| **Total** | **76** |        **760** |
