# Business and impact

## Who we serve

- **Farmers who already grow crops**, starting with rice, who want fast help when something goes wrong.
- **New and aspiring farmers** who want to start and do not know how.
- **Landowners who lease out land** and want to follow what is happening on it without being experts.

Everyone gets the core of KrishiSathi for free: asking by voice, text or photo, the answer, the farming guides and the farm diary. Revenue comes from the sources below. None of them is allowed to change the advice itself.

> Status: every revenue stream in this document is a plan; no revenue has been earned or measured. The Round 1 prototype is a scripted demo. It shows three of the streams in this table: the sponsored-access sheet ("প্রোগ্রামের কোটা থেকে"), the consultation payment sheet, and one labelled sponsor ad after an answer. That card is the ad placement from stream 3, not an advice-linked product suggestion (stream 4). It shows no other ads and no marketplace. Nothing is sent anywhere and no real money moves.

---

## The cost we have to cover

| Cost | What drives it |
|---|---|
| Multimodal AI and speech | Each voice or photo turn costs money through the AI API |
| Experts | Payment to verified agriculture experts for consultations |
| Backend | Light hosting and a key proxy that keeps API keys off the phone |
| Knowledge base | Human review of BRRI, DAE, BARC and BAMIS updates |
| Payments | Mobile money fees (bKash and similar) on paid consultations |

Offline guides, the farm profile, the stage calendar and the expense diary run on the phone, so they cost nothing per use.

---

## Revenue streams

| # | Stream | Who pays | How it works | When |
|---|---|---|---|---|
| 1 | **Sponsored access** | NGOs, cooperatives, agro-input companies, mobile operators | They pay a fee per active farmer or a programme fee so their farmers get full access. Donor-funded farmer programmes already exist in Bangladesh, but we could not find one that publishes a per-farmer price (see the market table below). | Primary, from the first pilot |
| 2 | **Paid expert consultations** | The farmer, or a sponsor on the farmer's behalf | A farmer books a chat or call with a verified agriculture expert. Sponsors can fund a number of free consultations for their farmers. | After the build window |
| 3 | **Event-based ads** | Advertisers | An ad is shown only after a farmer finishes something, for example after an answer is complete. One or two ads at most per session. Never when the app opens, never while the farmer is speaking, and never before or inside an answer. | After the pilot has real users |
| 4 | **Labelled product suggestions** | Sponsoring companies | After the verified advice, the app can show products from sponsors, clearly marked "Sponsored". See the rules below. | After the pilot |
| 5 | **Marketplace commission** | Buyers and sellers | Inputs, seedlings, produce, brokers and dealers, and land listings, with a small commission. | Long term, only after trust and legal checks |
| 6 | **Pro extras** | Farmers who choose them | Optional paid extras: more photo diagnoses, a priority expert queue, an ad-free view and season-plan reminders. The advice itself never sits behind the payment. | Not before the pilot |

Ads are the weakest stream while the user count is small, so we do not plan the business around them. Sponsored access and paid consultations carry the model early on. Ads and suggestions add to it as usage grows.

### Rules for ads and sponsored suggestions

KrishiSathi's promise is advice from verified sources and fewer unnecessary chemical sprays (SDG Target 2.4). Money from product companies can break that promise, so these rules apply:

1. The diagnosis and the advice are written first, from verified sources only. A sponsor can never change them, reorder them, or appear inside them.
2. A suggestion is shown only when the verified advice already says that kind of input is needed. If the advice is "do not spray", no pesticide is suggested.
3. Every sponsored item is labelled "Sponsored" in the same place and style, with the company name.
4. Sponsored items never carry doses or instructions of their own. Doses come only from the verified advice or the product label.
5. A farmer can always tap "ask the agriculture office" next to a suggestion.
6. Sponsors can pay for a place on the screen. They cannot pay for a better diagnosis.
7. A paid extra can never unlock better or faster advice. Diagnosis, the answer and the safety steps are the same for a farmer who pays nothing.

The prototype's sponsored card is the ad placement from stream 3, so it appears after every answer and carries a general product line, never a dose or an instruction. Advice-linked product suggestions (stream 4) follow rule 2 and are not in the prototype.

---

## Agriculture experts

Verified agriculture experts, such as agriculture graduates and advisers, answer the cases where the AI is not sure. This opens new paid work for them.

- **Verification:** We check qualifications before an expert can answer farmers.
- **Pay:** At the start, experts earn a payout per completed consultation, so we only pay when money has come in. Once sponsorship or consultation income is steady, we can offer a monthly retainer to a core group of experts.
- **Scope:** Experts work within the verified guidance of BRRI, DAE and BARC, and send emergencies to the local agriculture office.
- **AI first:** The AI does the first round of questions, so the expert sees a short summary and the photo, not a blank call.

### How sponsors pay for consultations

A sponsor does not pay one visit at a time, and a consultation is not open to everyone. Money and eligibility are fixed in advance, so no one can drain the budget by being first.

1. **Programme membership.** A sponsor (an NGO, cooperative or company) enrols its own farmers. A farmer joins with a programme code. Sponsor money pays only for that sponsor's farmers.
2. **Allowance per farmer.** Each enrolled farmer gets a set number of free consultations per season, for example 2. The sponsor chooses the number.
3. **Prepaid consultation budget.** The sponsor pays a consultation budget before the season starts. Each finished consultation is deducted at the agreed price. The sponsor sees the balance and can top it up.
4. **When the allowance or budget runs out.** The farmer can still ask the AI for free and can pay for an expert consultation themselves.
5. **AI first.** The AI answers first. A consultation is offered when the AI is not sure, and the case summary goes to the expert, so experts spend their time on the cases that need them.
6. **No open-ended billing.** In the pilot we do not bill sponsors after the fact, because experts are paid for each consultation as it is completed.

Sponsors therefore pay two separate things: an access fee per active farmer, and a consultation budget. In the unit economics below, the 50 consultations a month in the pilot case are paid from the sponsor's consultation budget at BDT 100 each.

**Has this been done before?** We found no agricultural programme in Bangladesh that prepays for a block of expert consultations the way we describe; the closest examples are in health care. BGMEA and Common Health agreed on up to 100,000 free telemedicine consultations for garment workers ([BGMEA](https://www.bgmea.com.bd/page/BGMEA_and_Common_Health_sign_agreement_to_provide_Free_Telemedicine_Consultations_to_1_lakh_garment_workers)), and a nonprofit, The Steps.org, funds telemedicine centres in rural Bangladesh ([NPR](https://www.npr.org/sections/goatsandsoda/2019/11/06/775118353/the-doctor-will-skype-you-now-virtual-checkups-reach-bangladeshs-isolated-island)). A study of telemedicine in Bangladesh also notes that many pilot projects lacked long-term sustainability ([a2i study](https://ebooks.iospress.nl/pdf/doi/10.3233/978-1-61499-712-2-127)). That is why we use budget caps and let farmers pay when sponsor funds run out.

---

## Unit economics

All amounts are in BDT per month unless stated. Some inputs come from published sources. The rest are our own assumptions, marked as such, and we will replace them with measured numbers in the build window and the pilot.

### Inputs

| # | Input | Value | Basis |
|---|---|---|---|
| A1 | Exchange rate | 125.67 BDT per USD | Mid-market rate from exchangerate-api, read 3 December 2026 (the date of this model). Only USD figures move when this changes. |
| A2 | AI model price | USD 1.50 per 1M input tokens, USD 7.50 per 1M output tokens | Read from Google's [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) and [Vertex AI pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) on 3 December 2026. Both list $0.75 / $3.75 as introductory pricing until 31 December 2026 and $1.50 / $7.50 from 1 January 2027, so we model the higher price. Image input counts 258 tokens and audio 25 tokens a second. |
| A3 | Tokens per conversation | 14,000 input, 2,000 output | Our estimate: about 4 turns with roughly 3,500 input tokens each (instructions, retrieved guidance, chat history, one leaf photo, a short voice clip). Bangla text uses many tokens, so output is set high. **Assumption** |
| A4 | AI cost per conversation | BDT 9 | Raw cost is USD 0.036, about BDT 4.5 at the rate in A1. We double it for retries and a second safety-check pass. A smaller model costs much less; see the test below. |
| A5 | Conversations per active farmer | 6 per month in season | **Assumption** |
| A6 | Sponsor fee | BDT 100 (about USD 0.80) per active farmer per month | **Assumption**, to test with sponsors in the pilot. It is a sponsor price, not a farmer price: Grameenphone charged farmers a BDT 3 weekly subscription plus BDT 1 a minute for calls, so BDT 100 is several times the retail price. |
| A7 | Fixed costs | Pilot: BDT 20,000 (hosting and key proxy 5,000, part-time knowledge review 15,000). Growth case: BDT 150,000 | **Assumption** |
| A8 | Expert consultations | 5% of active farmers book one per month. The farmer or sponsor pays BDT 100 for a session of about 10 minutes. The expert gets BDT 60, which is BDT 360 an hour. Collecting the money costs 2% and sending it to the expert costs a flat BDT 5, so a consultation leaves about BDT 33. | **Assumption**. The expert rate is above the BDT 11,571–28,586 monthly range that Paylab Bangladesh reports for agriculture roles, because we pay per short task, not per month. |
| A9 | Ads | 1.5 ads per conversation at BDT 50 per 1,000 views (about USD 0.40) | Published Bangladeshi rates run from BDT 50 to BDT 280 per 1,000 impressions, so we use the bottom of the range. **Assumption, kept low on purpose** |
| A10 | Sponsored suggestions | 1% of conversations lead to a click, worth BDT 20 per click | No published commission rate for agricultural products in Bangladesh was found, so this is a guess to test. **Assumption** |

### What we checked against the market

We did not want to invent prices, so we checked each input against a published Bangladeshi figure. Where nothing is published, the number stays an assumption and says so.

| Item | What we found | Where | What we use |
|---|---|---|---|
| Farmer price for voice advice | BDT 3 a week subscription, plus BDT 1 a minute for calls, with 750,000 users by December 2016 | [Grameenphone](https://www.grameenphone.com/bn/personal/services/vas/gp-krishi-sheba) (page still live in 2026); [GSMA case study](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2017/07/gp-krishi-sheba-mobile-agriculture-service-grameenphone-bangladesh.pdf) | A sponsor fee of BDT 100 is a business price, not a farmer price. |
| Payment collection | 1.75% to 2.20% for bKash and Nagad at one gateway, 2.5% at another | [aamarPay](https://aamarpay.com/pricing), [SSLCOMMERZ](https://www.sslcommerz.com/pricing/), read December 2026 | 2% |
| Paying an expert | BDT 5 per send to a non-Priyo number, free up to BDT 25,000 a month across five Priyo numbers | bKash send-money rates, checked November 2026 | BDT 5 flat |
| Expert salary | BDT 11,571 to 28,586 a month, average BDT 19,394 | [Paylab Bangladesh](https://www.paylab.com/bd/salaryinfo/agriculture-food-industry) | BDT 60 for 10 minutes, about BDT 360 an hour |
| Ad rates | BDT 50 to 280 per 1,000 impressions, BDT 2 to 20 per click | Bangladeshi agency benchmarks, November 2026 | BDT 50 per 1,000, the bottom of the range |
| Donor money for farmer programmes | Agriculture received Tk 202 crore through the NGO Affairs Bureau in FY2024-25, 2.2% of Tk 9,220 crore of foreign grants | [TBS](https://www.tbsnews.net/bangladesh/ngo-funds-boom-fy25-despite-usaid-cuts-1235001), 13 September 2025 | Context: sponsor money exists, but agriculture is a small share of it. |
| Demand for free advice | 92,094 calls to the DAE helpline 16123 between July 2025 and June 2026 | [BSS](https://www.bssnews.net/special-stories/401845), 2 July 2026 | Context only, not revenue. |

Two numbers we could not find: a published per-farmer price for advisory services in Bangladesh, and a cost-per-farmer benchmark for agricultural programmes. We therefore keep the BDT 100 fee as an assumption, and the pilot exists to replace it with a signed number.

The clearest warning in this table is the first row. The only published price we found for a Bangladeshi farmer information service starts at about BDT 13 a month before call charges, and that service took 750,000 users to reach its scale. It is also why we sell to sponsors rather than to farmers, and why the fee is the first thing the pilot measures.

### Per farmer, per month

AI cost for one active farmer is 6 conversations × BDT 9 = **BDT 54**. Consultations add BDT 1.65, ads BDT 0.45 and suggestions BDT 1.20. A sponsor paying BDT 100 therefore leaves about **BDT 49** to cover fixed costs and profit.

### Pilot case: one NGO or cooperative, 1,000 active farmers, all sponsored

| Revenue | BDT | Cost | BDT |
|---|---|---|---|
| Sponsor fees (1,000 × 100) | 100,000 | AI conversations (1,000 × 54) | 54,000 |
| Consultation fees (50 × 100) | 5,000 | Consultations: expert payout and payment costs (50 × 67) | 3,350 |
| Event-based ads | 450 | Fixed costs | 20,000 |
| Sponsored suggestions | 1,200 | | |
| **Total** | **106,650** | **Total** | **77,350** |

**Net: about BDT 29,300 per month (about USD 233), or BDT 29 per farmer.** Break-even is about **406 farmers**, and the lowest sponsor fee that still breaks even at 1,000 farmers is about **BDT 71**.

### Growth case: 50,000 active farmers, half of them sponsored

Farmers without a sponsor still cost us AI money, so we limit them to 3 free AI conversations a month. Sponsored farmers get the full 6.

| Revenue | BDT | Cost | BDT |
|---|---|---|---|
| Sponsor fees (25,000 × 100) | 2,500,000 | AI, sponsored (25,000 × 54) | 1,350,000 |
| Consultation fees (2,500 × 100) | 250,000 | AI, unsponsored (25,000 × 3 × 9) | 675,000 |
| Event-based ads | 16,875 | Consultations (2,500 × 67) | 167,500 |
| Sponsored suggestions | 45,000 | Fixed costs | 150,000 |
| **Total** | **2,811,875** | **Total** | **2,342,500** |

Ads and suggestions are counted over 225,000 conversations a month (25,000 sponsored × 6, plus 25,000 unsponsored × 3), not 300,000.

**Net: about BDT 469,000 per month (about USD 3,700).** Without the cap on free conversations, the same 50,000 farmers also cost another BDT 675,000 in AI, while ads and suggestions rise to BDT 22,500 and BDT 60,000, so the case then loses about BDT 185,000 a month. The cap is part of the model.

### What the numbers tell us

- **The model stands on sponsor fee versus AI cost.** Ads and suggestions together add BDT 1,650 a month in the pilot case, and consultations add BDT 1,650. Take away ads and suggestions and the case still earns BDT 27,650; take away consultations as well and it earns BDT 26,000. We therefore do not rely on ads.
- **Consultations are not a profit engine.** They earn about BDT 33 each. Their value is quality, trust, and paid work for experts.
- **The fee is unproven.** No published per-farmer advisory price exists in Bangladesh, and the only published farmer price we found, a BDT 3 weekly subscription from Grameenphone, is a retail price that sponsors will use as a comparison.
- **Three numbers decide everything, and the pilot must prove them:** what a sponsor will pay per farmer, what a conversation really costs, and whether a cheaper model answers well enough to use. The first two are prices. The third is a quality test.

### What if we are wrong?

Pilot case, 1,000 farmers, monthly net:

| Change | Net (BDT) |
|---|---|
| Base case | +29,300 |
| AI cost per conversation doubles | −24,700 |
| Sponsor fee drops to BDT 70 | −700 |
| Sponsor fee drops to BDT 50 | −20,700 |
| Sponsor fee BDT 70 and AI cost 1.5 times higher | −27,700 |
| No ads and no suggestions | +27,650 |
| No consultations | +27,650 |

If AI cost turns out higher, we respond in this order: shorter answers, cached instructions and guidance, a cheaper model for routine turns, then a higher sponsor fee.

### If a sponsor offers a third of our fee

BDT 35 a month is a third of our assumed fee, not a published market price. We use it because a sponsor that already pays field staff will compare our fee with that cost, and will push down. The table fixes 1,000 farmers and BDT 20,000 fixed costs, then varies the two numbers we control: conversations per farmer and the model tier. The AI costs come from Google's published prices, doubled for retries.

| Case | Conversations per farmer | AI cost per conversation (BDT) | Net per month (BDT) | Farmers to break even |
|---|---|---|---|---|
| Flagship model, today's usage | 6 | 9.05 | −36,000 | never (each farmer loses money) |
| Flagship model, fewer conversations | 3 | 9.05 | −9,675 | about 1,940 |
| Flash-Lite model, today's usage | 6 | 2.31 | +4,440 | about 820 |
| Flash-Lite model, lean prompts | 6 | 0.96 | +12,540 | about 615 |
| Flash-Lite model, lean prompts, fewer conversations | 3 | 0.96 | +14,595 | about 578 |

At BDT 35 the fee alone does not decide the outcome; the model tier does. The flagship model at BDT 9.05 loses money at every size, so at that fee we cannot stay on the flagship model. A Flash-Lite model at BDT 2.31 still earns money at today's usage, and lean prompts earn more. The catch is that we have not yet shown a smaller model answers Bangla voice questions over a leaf photo well enough. That is a build-window test, not a claim.

Two controls follow from the table. The free-tier cap stays, because an unsponsored farmer at six conversations costs BDT 54 against no fee. And the model choice becomes a product decision, not only a technical one: routine turns go to the small model, and the large one is kept for hard cases that would otherwise need an expert.

The room to cut is real. A routine turn, such as a follow-up question about the same crop, does not need the largest model, and cached instructions and retrieved guidance are charged at a fraction of a normal turn instead of the full price. The offline companion already runs on the phone at no cost per use.

---

## Path to scale

1. **Competition MVP:** Rice-first Android app, verified knowledge base, offline season companion, Bangla voice-first.
2. **Pilot:** One NGO or cooperative, a group of smallholder rice farmers. We measure how many farmers follow the advice, what each conversation costs, and what sponsors will pay. First paid expert consultations.
3. **More crops and regions:** Maize, potato, jute, vegetables and more, added through verified knowledge-base entries, until the app covers the main crops grown in Bangladesh.
4. **Event-based ads and labelled suggestions**, once real usage exists and the rules above are tested.
5. **Marketplace:** Brokers and dealers, land lease and exchange listings, and buying and selling of inputs, seedlings and produce. This needs trust, fraud checks and legal review first, so it comes last.

---

## Risks we plan for

| Risk | What we do |
|---|---|
| Sponsors push the advice towards their products | The rules above. Advice is written before any sponsor content and cannot be paid for. |
| Weak expert answers | Verification, scope limits and a way for farmers to report a bad answer. |
| Ads annoy farmers | At most two ads after a finished task, never during an answer. We drop ads if they hurt use. |
| Farmers cannot pay online | Sponsors can fund free consultations. Mobile money is the payment method. |
| Privacy | Farm data stays on the phone. Sponsors see only anonymous, regional summaries. |

---

## UN SDG alignment and measurable indicators

KrishiSathi supports **UN Sustainable Development Goal 2 (Zero Hunger)**.

| SDG Target | How KrishiSathi contributes | Indicators (to measure in a pilot) |
|---|---|---|
| **Target 2.4** *(Primary)*: sustainable food production and resilient agricultural practices | Accurate, grounded diagnosis and ask-back triage reduce guesswork and unnecessary chemical spraying, protecting soil, water and farmer health. | • Share of advised sessions where farmers followed the guidance<br>• Self-reported unnecessary chemical applications avoided |
| **Target 2.3** *(Secondary)*: double the productivity and incomes of small-scale food producers | Earlier, stage-appropriate action reduces crop loss, and the expense diary helps farmers track seasonal costs. Paid expert work also creates income for agriculture graduates. | • Seasonal production cost per decimal (from the in-app diary)<br>• Self-reported yield and loss compared with the previous season |

*These are indicators for our post-competition pilot. We do not claim measured field impact before running one.*
