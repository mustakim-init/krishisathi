# Business and impact

## Who we serve

- **Farmers who already grow crops**, starting with rice, who want fast help when something goes wrong.
- **New and aspiring farmers** who want to start and do not know how.
- **Landowners who lease out land** and want to follow what is happening on it without being experts.

Everyone gets the core of KrishiSathi for free: asking by voice, text or photo, the answer, the farming guides and the farm diary. Revenue comes from the sources below. None of them is allowed to change the advice itself.

> Status: every revenue stream in this document is a plan. The Round 1 prototype is a scripted UI and shows none of them. We will not claim revenue or measured results before a pilot.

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
| 1 | **Sponsored access** | NGOs, cooperatives, agro-input companies, mobile operators | They pay a fee per active farmer or a programme fee so their farmers get full access. Mobile operators have paid for farmer services before, for example Grameenphone's *Krishi Sheba*, described in a [GSMA case study](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2017/07/gp-krishi-sheba-mobile-agriculture-service-grameenphone-bangladesh.pdf). | Primary, from the first pilot |
| 2 | **Paid expert consultations** | The farmer, or a sponsor on the farmer's behalf | A farmer books a chat or call with a verified agriculture expert. Sponsors can fund a number of free consultations for their farmers. | After the build window |
| 3 | **Event-based ads** | Advertisers | An ad is shown only after a farmer finishes something, for example after an answer is complete. One or two ads at most per session. Never when the app opens, never while the farmer is speaking, and never before or inside an answer. | After the pilot has real users |
| 4 | **Labelled product suggestions** | Sponsoring companies | After the verified advice, the app can show products from sponsors, clearly marked "Sponsored". See the rules below. | After the pilot |
| 5 | **Marketplace commission** | Buyers and sellers | Inputs, seedlings, produce, brokers and dealers, and land listings, with a small commission. | Long term, only after trust and legal checks |

Ads are the weakest stream while the user count is small, so we do not plan the business around them. Sponsored access and paid consultations carry the model early on. Ads and suggestions add to it as usage grows.

### Rules for ads and sponsored suggestions

KrishiSathi's promise is advice from verified sources and fewer unnecessary chemical sprays (SDG Target 2.4). Money from product companies can break that promise, so these rules apply:

1. The diagnosis and the advice are written first, from verified sources only. A sponsor can never change them, reorder them, or appear inside them.
2. A suggestion is shown only when the verified advice already says that kind of input is needed. If the advice is "do not spray", no pesticide is suggested.
3. Every sponsored item is labelled "Sponsored" in the same place and style, with the company name.
4. Sponsored items never carry doses or instructions of their own. Doses come only from the verified advice or the product label.
5. A farmer can always tap "ask the agriculture office" next to a suggestion.
6. Sponsors can pay for a place on the screen. They cannot pay for a better diagnosis.

---

## Agriculture experts

Verified agriculture experts, such as agriculture graduates and advisers, answer the cases where the AI is not sure. This opens new paid work for them.

- **Verification:** We check qualifications before an expert can answer farmers.
- **Pay:** At the start, experts earn a payout per completed consultation, so we only pay when money has come in. Once sponsorship or consultation income is steady, we can offer a monthly retainer to a core group of experts.
- **Scope:** Experts work within the verified guidance of BRRI, DAE and BARC, and send emergencies to the local agriculture office.
- **AI first:** The AI does the first round of questions, so the expert sees a short summary and the photo, not a blank call.

---

## Unit economics

All amounts are in BDT per month unless stated. Some inputs come from published sources. The rest are our own assumptions, marked as such, and we will replace them with measured numbers in the build window and the pilot.

### Inputs

| # | Input | Value | Basis |
|---|---|---|---|
| A1 | Exchange rate | 123 BDT per USD | Wise mid-market rate was about 122.8 on 1 December 2026 (rounded up) |
| A2 | AI model price | USD 1.50 per 1M input tokens, USD 7.50 per 1M output tokens | Google's [Vertex AI pricing page](https://cloud.google.com/vertex-ai/generative-ai/pricing) lists this as the standard price for its Flash-class models from 1 January 2027, with half-price introductory pricing until 31 December 2026. If we choose another model, only this row changes. |
| A3 | Tokens per conversation | 14,000 input, 2,000 output | Our estimate: about 4 turns with roughly 3,500 input tokens each (instructions, retrieved guidance, chat history, one leaf photo, a short voice clip). Bangla text uses many tokens, so output is set high. **Assumption** |
| A4 | AI cost per conversation | BDT 9 | Raw cost is USD 0.036, about BDT 4.4. We double it for retries and a second safety-check pass. |
| A5 | Conversations per active farmer | 6 per month in season | **Assumption** |
| A6 | Sponsor fee | BDT 100 (about USD 0.81) per active farmer per month | **Assumption**, to test with sponsors in the pilot |
| A7 | Fixed costs | Pilot: BDT 20,000 (hosting and key proxy 5,000, part-time knowledge review 15,000). Growth case: BDT 150,000 | **Assumption** |
| A8 | Expert consultations | 5% of active farmers book one per month. The farmer or sponsor pays BDT 100 for a session of about 10 minutes. The expert gets BDT 60, which is BDT 360 per hour. Payment fee 1.5%. | **Assumption** |
| A9 | Ads | 1.5 ads per conversation at BDT 40 per 1,000 views (about USD 0.33) | **Assumption**, kept low on purpose |
| A10 | Sponsored suggestions | 1% of conversations lead to a click, worth BDT 20 per click | **Assumption** |

### Per farmer, per month

AI cost for one active farmer is 6 conversations × BDT 9 = **BDT 54**. A sponsor paying BDT 100 leaves BDT 46 to cover fixed costs and profit.

### Pilot case: one NGO or cooperative, 1,000 active farmers, all sponsored

| Revenue | BDT | Cost | BDT |
|---|---|---|---|
| Sponsor fees (1,000 × 100) | 100,000 | AI conversations (1,000 × 54) | 54,000 |
| Consultation fees (50 × 100) | 5,000 | Consultations: expert payout, payment fee and AI (50 × 70.5) | 3,525 |
| Event-based ads | 360 | Fixed costs | 20,000 |
| Sponsored suggestions | 1,200 | | |
| **Total** | **106,560** | **Total** | **77,525** |

**Net: about BDT 29,000 per month (about USD 236), or BDT 29 per farmer.** Break-even is about **408 farmers**, and the lowest sponsor fee that still breaks even at 1,000 farmers is about **BDT 71**.

### Growth case: 50,000 active farmers, half of them sponsored

Farmers without a sponsor still cost us AI money, so we limit them to 3 free AI conversations a month. Sponsored farmers get the full 6.

| Revenue | BDT | Cost | BDT |
|---|---|---|---|
| Sponsor fees (25,000 × 100) | 2,500,000 | AI, sponsored (25,000 × 54) | 1,350,000 |
| Consultation fees (2,500 × 100) | 250,000 | AI, unsponsored (25,000 × 3 × 9) | 675,000 |
| Event-based ads | 18,000 | Consultations (2,500 × 70.5) | 176,250 |
| Sponsored suggestions | 60,000 | Fixed costs | 150,000 |
| **Total** | **2,828,000** | **Total** | **2,351,250** |

**Net: about BDT 477,000 per month (about USD 3,900).** Without the cap on free conversations, the same case loses about BDT 198,000 a month, so the cap is part of the model.

### What the numbers tell us

- **The model stands on sponsor fee versus AI cost.** Ads and suggestions together add about BDT 1,560 a month in the pilot case, and consultations add about BDT 1,475. Take away all three and the pilot case still earns about BDT 26,000. We therefore do not rely on ads.
- **Consultations are not a profit engine.** They earn about BDT 29 each. Their value is quality, trust, and paid work for experts.
- **Two numbers decide everything, and the pilot must prove them:** what a sponsor will pay per farmer, and what a conversation really costs.

### What if we are wrong?

Pilot case, 1,000 farmers, monthly net:

| Change | Net (BDT) |
|---|---|
| Base case | +29,035 |
| AI cost per conversation doubles | −25,415 |
| Sponsor fee drops to BDT 70 | −965 |
| Sponsor fee drops to BDT 50 | −20,965 |
| Sponsor fee BDT 70 and AI cost 1.5 times higher | −28,190 |
| No ads and no suggestions | +27,475 |
| No consultations | +27,560 |

If AI cost turns out higher, we respond in this order: shorter answers, cached instructions and guidance, a cheaper model for routine turns, then a higher sponsor fee.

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
