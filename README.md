# KrishiSathi (কৃষিসাথী)

<p align="center">
  <img src="docs/images/app-icon.png" width="112" alt="KrishiSathi app icon" />
</p>

A Bangla-first, voice-first AI companion for farmers in Bangladesh: people who already farm, people who want to start, and landowners who lease their land out. You speak what is wrong with your crop, it asks a few short follow-up questions, and it answers out loud in simple Bangla using verified agricultural guidance. We start with rice—the crop most farmers grow—while building the system so new crops can be added through verified content rather than rebuilding the app.

| | |
|---|---|
| **Team** | Team Digonto — four undergraduate students from BRAC University |
| **Track** | Agriculture — Aethermind 2026, BUCC, BRAC University |
| **UN SDG** | Target 2.4 (primary), Target 2.3 (secondary) |
| **First crop** | Rice (আউশ, আমন, বোরো) — starting point, not the boundary |
| **Status** | Round 1: static clickable prototype (`mockup/`). The Android app will be built during the Dec 11–20, 2026 build window. |
| **Live prototype** | [krishisathi-three.vercel.app](https://krishisathi-three.vercel.app) — the clickable Round 1 prototype, running on scripted demo data |
| **Pitch video** | [KrishiSathi — Bangla Voice AI for Rice Farmers](https://youtu.be/3QNPAxUleDw) — English narration, with the farmer's line in Bangla |
| **Pitch deck** | [KrishiSathi-Deck.pdf](https://drive.google.com/file/d/1P-xMNt_gJc93HFAWCf2F_5aJZyozkxMF/view) |
| **License** | MIT |

## What the prototype looks like

| Home | Ask by voice | Answer |
|---|---|---|
| ![Home screen with one large microphone button and today's farm summary](docs/images/home.png) | ![The farmer's Bangla question and two short follow-up questions](docs/images/talk.png) | ![Answer screen with the likely cause, cited steps and an expert option](docs/images/result.png) |
| **Verified experts** | **Offline guides** | |
| ![Expert list with chat and call buttons for each sample expert](docs/images/expert.png) | ![Rice season guide with expandable stages and a listen button](docs/images/guides.png) | |

Every screen above is the scripted Round 1 prototype and carries the **ডেমো** badge. The questions, answers and experts are demo content, not real diagnoses or real people.

## Why we built it

Farming employs close to half of Bangladesh's workforce, and around 80% of farmers are smallholders (with UNDP reporting over 76% on small and marginal land — [source](https://www.undp.org/node/148791)). When a rice crop falls sick, expert help is often out of reach. A wrong guess can cost a season's harvest, and the common fallback is to spray more chemicals, raising costs and harming soil and water.

Most farming apps assume the user can type in search bars, read nested menus, and sign in with an email and password. In practice, many rural farmers are comfortable with visual, pattern-based apps like *imo*—they recognize big icons and repeat familiar steps once shown—but struggle with text-heavy navigation and account logins. KrishiSathi is designed to feel like asking a knowledgeable neighbour, with zero mandatory sign-in.

## What it does

- **Voice-first ask-back diagnosis:** Tap one large mic button and speak in Bangla (or send a leaf photo). Because a photo alone can mislead, the assistant asks short follow-up questions until it can name a likely cause or decides it cannot, then answers out loud in Bangla. The model decides what to ask; the pilot caps the number of turns for cost and to avoid tiring the farmer. The prototype shows one two-question path.
- **Grounded, safe advice:** Guidance comes strictly from verified Bangladeshi agricultural sources (BRRI, DAE, BARC, BAMIS). When confidence is low or a crop is not covered, KrishiSathi admits it and points the farmer to the local agriculture office instead of guessing.
- **Talk to a verified agriculture expert:** When the AI is not enough, or the farmer wants a person, they can book a chat or call with a verified agriculture expert, and the case summary goes with them so nothing is repeated. The prototype shows scripted, labelled previews of the chat, the call and the payment; real experts and calls come after the build window. See [business and impact](docs/business-and-impact.md).
- **Offline season companion:** Farmers can save their field profile (locally on the device, no login required), see their crop's growth stage and daily tasks, browse illustrated guides with audio, and keep a simple expense diary (*খরচের খাতা*)—all without an internet connection.

## How it works (beyond a thin AI wrapper)

The AI model handles Bangla speech/text and leaf-image understanding. Our own application logic controls retrieval, follow-up decisions, safety checks, and offline modules:

```mermaid
flowchart TD
  F[Farmer: Bangla Voice / Text / Leaf Photo] --> A[1. Understanding: AI extracts symptoms & image quality]
  A --> R[2. Retrieval - Ours: Score against verified KB by symptoms, stage & season]
  R --> D{3. Decision - Ours}
  D -->|Ambiguous & < 3 turns| Q[Ask 1 short Bangla follow-up question]
  D -->|Clear match| C[4. Grounded Answer: Compose reply from cited KB entries only]
  D -->|Low score / Unsupported| E[Escalate to local agriculture office]
  C --> S[5. Safety Validator - Ours: Reject uncited steps or unverified pesticide/doses]
  S --> O[Spoken Bangla Audio + Text + Offline History]
```

## Who it is for and how it pays for itself

Farmers use the core of KrishiSathi (ask, answer, guides, farm diary) **for free**. The money comes from several sources that are kept apart from the advice itself:

1. **Sponsors:** NGOs, cooperatives, agro-input companies and mobile operators that already serve farmers pay to give their farmers access.
2. **Paid expert consultations:** Farmers (or their sponsor) pay per session to talk to a verified agriculture expert. This creates paid work for agriculture graduates.
3. **Event-based ads:** One or two ads, shown only after a farmer finishes something (for example, after an answer is complete). Never before or during an answer.
4. **Labelled product suggestions:** Sponsor products appear only after the verified advice, clearly marked as sponsored, and only where the verified advice already calls for that kind of input.
5. **Later, a marketplace:** Inputs, seedlings, produce and land listings, with a small commission.
6. **Later, paid extras:** Optional extras such as more photo diagnoses or a priority expert queue. The advice itself is never behind the payment.

All of these are plans. The Round 1 prototype shows scripted, clearly labelled previews of three of them: the sponsored-access sheet, the consultation payment sheet, and one sponsor ad placement after an answer. No other ads and no marketplace are in it. Details, guardrails and the order we will build them in are in [business and impact](docs/business-and-impact.md).

## What already exists

Several tools already serve Bangladeshi farmers, including Dr. Chashi, BRRI's *ধান সুরক্ষা*, Crops Doctor, GP Krishi Sheba, iFarmer, Syngenta's CENTRIGO, Krishi Desk, Digital Khamari, and KrishokBondhu. We compared each one and explained our differentiation in [market and competition](docs/market-and-competition.md).

## The goal behind it

KrishiSathi supports **UN Sustainable Development Goal 2**:
- **Target 2.4 (Primary):** Sustainable and resilient farming—reducing unnecessary chemical sprays through accurate, grounded triage.
- **Target 2.3 (Secondary):** Higher productivity and income for small-scale farmers—helping them act early and track seasonal costs.

## How to run the Round 1 prototype

The Round 1 prototype lives in `mockup/`. It is a static React + TypeScript app built with Vite, Material 3 web components, and a self-hosted copy of Hind Siliguri. All conversations, weather, and diagnoses in this prototype are scripted and clearly labeled **ডেমো**.

```bash
cd mockup
npm install
npm run dev       # opens the prototype at http://localhost:5173
```

To build the static files for deployment (Netlify, Vercel, or GitHub Pages):

```bash
cd mockup
npm run build     # type-checks and outputs static files to mockup/dist/
npm run preview   # previews the built output locally
```

Requires Node 20.19+ or 22.12+. The prototype is designed mobile-first (360–412 px width, shown inside a phone frame on desktop).

The Android app does not exist yet; it will be built fresh during the Dec 11–20 build window, with API keys stored in git-ignored `local.properties`.

## How AI is used

This is the full list of AI tools used on this project. Nothing is hidden from this table.

| Tool | What we used it for | Review |
|---|---|---|
| Claude (Anthropic) | Research, planning, drafting documents | Draft output is read and corrected by a team member before it is committed |
| ChatGPT (OpenAI) | Brainstorming, drafting documents | Draft output is read and corrected by a team member before it is committed |
| OpenCode with DeepSeek V4.1 Flash Free | Coding assistant: repository setup, writing and editing project documentation, and building the pitch video's React components | Draft output is read and corrected by a team member before it is committed |
| Codebuff (Freebuff) | Coding assistant: building the Round 1 prototype, editing the README and preparing commits | Draft output is read and corrected by a team member before it is committed |
| ElevenLabs | AI voiceover for the Round 1 pitch video, read from our own script | The voice is our English narration only; the farmer's Bangla line is our own recording. The end card labels the narration "Voiceover: ElevenLabs AI voice" |
| Whisper (`whisper.cpp`, `base.en`) | Timing the burned-in captions of the pitch video against our own narration | Run once, offline, on audio we recorded; it did not write or change any wording |

Speech recognition and text-to-speech models for the app have not been chosen yet. Any voice model selected in Phase 2 will be listed here with its licence and cost.

The Round 1 pitch video uses an ElevenLabs AI voiceover, labelled on screen in its end card. We wrote the script, and the AI voice only reads it. Nothing in the film is filmed or generated footage: every frame is drawn in code with Remotion, and the device is our own prototype rebuilt as React components at its real 390 × 844, so the interface inside it animates. The one photograph in it is a stock picture of a farmer, used to stand for the demo farmer rather than to show a real customer. We have not generated any images or video footage with AI. Any that we add later will carry a visible label saying so.

## Open-source libraries

Everything the Round 1 prototype uses, with its licence:

| Library | Version | Licence | What it does here |
|---|---|---|---|
| [React](https://react.dev) and React DOM | 19.3 | MIT | Draws the screens and keeps their state |
| [Material 3 web components](https://md3.io) (`material`) | 3.16 | MIT | Buttons, cards, dialogs, navigation bar, progress bar and checkboxes |
| [Vite](https://vite.dev) | 7.3 | MIT | Development server and the production build |
| [TypeScript](https://www.typescriptlang.org) | 5.9 | Apache-2.0 | Type checking during the build; it is not shipped to the browser |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 5.2 | MIT | Build-time support for React |
| [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri), Indian Type Foundry | 400, 600, 700 | SIL Open Font License 1.1 | The Bangla typeface, stored in `mockup/public/fonts/` together with its licence file |

Every library added to the Android app in Phase 2 will be listed here in the same way.

The pitch video is built with its own small set of libraries:

| Library | Licence | What it does here |
|---|---|---|
| [Remotion](https://remotion.dev) | Remotion licence — free for individuals; a paid company licence is needed above three employees | Draws every frame of the pitch video from React components |
| [Fraunces](https://fonts.google.com/specimen/Fraunces) | SIL Open Font License 1.1 | Display typeface in the pitch video |
| [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) | SIL Open Font License 1.1 | Bangla and Latin text in the video, the same files the prototype uses |
| [FFmpeg](https://ffmpeg.org) | LGPL-2.1-or-later or GPL-2.0-or-later, depending on the build | Mixes the voice files and writes the final MP4 |

The phone in the video is not a 3D model and not a screenshot: every screen on it is our own prototype rebuilt as React components at its 390 × 844, inside a drawn device frame, which is why the interface animates.

## Datasets

None yet. The photo test set for the build window will be our own photographs plus openly licensed images, and each source will be listed here.

## Knowledge base sources

Advice in the app comes only from public Bangladeshi agriculture guidance: the Bangladesh Rice Research Institute (BRRI), the Department of Agricultural Extension (DAE), the Bangladesh Agricultural Research Council (BARC), and BAMIS agro-advisories. Each entry records its exact page, publisher and access date, and is checked against the source by a team member before it is used. There is no entry without a source, and no advice in the app that isn't in an entry.

## Known limitations

- The Round 1 submission is a scripted prototype. It does not diagnose anything and does not use a real camera or microphone.
- The Android app will be built during the competition's 10-day window and is not yet released.
- The app is Bangla-first. The Round 1 prototype also has an English toggle so that judges can read it; the Android app will launch Bangla-first. It starts with rice; for any crop without verified guidance, it states so and points to the local agriculture office.
- It is not a replacement for an agriculture officer.
- Expert consultations, ads, sponsored suggestions, paid extras and the marketplace are plans, not revenue. The prototype shows scripted and labelled versions of sponsored access, consultation payment and one sponsor ad. It does not show other ads, paid extras or a marketplace, and no money moves anywhere.
- Bangla speech recognition and text-to-speech have not been tested widely yet; regional dialects are untested.
- There are no accuracy numbers yet. Any figures we publish later will come from our own described test set, including failures.
- The conversation needs internet. Only the guides, calendar, farm profile, diary and history work offline.

## License

MIT. See [LICENSE](LICENSE).
