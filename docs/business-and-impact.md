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

## Unit economics framework

We have not measured real costs yet, so we do not publish price numbers. We will measure them during the build window.

| Variable | Meaning | How we find it |
|---|---|---|
| N | Active farmers in a sponsor programme | Set per partner |
| C_ai | AI and speech cost per farmer per month | Measured from real request sizes and conversation counts |
| P_sponsor | Sponsor fee per active farmer per month | Priced above C_ai plus the share of backend and review costs |
| Consults | Paid consultations per month | Measured in the pilot |
| Fee and payout | What the farmer pays and what the expert gets | Fee minus payout minus payment fees is the margin per consultation |

**Monthly margin** = N × (P_sponsor − C_ai) + consultation margin + ad and sponsor income − fixed costs (hosting, knowledge-base review).

The business works when sponsor fees and consultation margins cover AI cost, expert payouts and fixed costs. Ads and product suggestions are extra income on top.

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
