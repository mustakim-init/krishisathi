/* The prototype is bilingual: the language picked at onboarding is used for the
   whole interface, and only that language is shown at a time. English strings
   live in one place so a missing translation is easy to spot. */

import { createContext, useContext, type ReactNode } from "react";

export type Lang = "bn" | "en";

const LANG_KEY = "krishisathi.lang";

export function readLang(): Lang {
  try {
    return window.localStorage.getItem(LANG_KEY) === "en" ? "en" : "bn";
  } catch {
    return "bn";
  }
}

export function writeLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* Private mode can block storage; the demo still works without it. */
  }
}

const LangContext = createContext<Lang>("bn");

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** Bangla string -> English string. A missing entry falls back to Bangla. */
export const EN: Record<string, string> = {
  /* Shell */
  "কৃষিসাথী": "KrishiSathi",
  "ডেমো": "Demo",
  "হোম": "Home",
  "কথা": "Talk",
  "কথা বলুন": "Talk",
  "জমি": "Farm",
  "আমার জমি": "My farm",
  "সাহায্য": "Help",

  /* Onboarding */
  "ভাষা বেছে নিন": "Choose your language",
  "পুরো অ্যাপ এই ভাষাতেই চলবে।": "The whole app will use this language.",
  "বাংলা": "Bangla",
  "ইংরেজি": "English",
  "মুখে বলুন, উত্তর শুনুন": "Speak your problem, hear the answer",
  "বড় মাইক চেপে সমস্যা বলুন। অ্যাপ ছোট প্রশ্ন করে, সহজ করে উত্তর দেয়।":
    "Press the big mic and say what is wrong. The app asks a couple of short questions, then answers in plain words.",
  "পাতার ছবি দেখান": "Show a leaf photo",
  "দাগ বা পোকা দেখলে কাছ থেকে ছবি তুলুন। অ্যাপ আরও দুটি প্রশ্ন করবে।":
    "If you see spots or insects, take a close photo. The app asks two more questions.",
  "সবকিছু এক জায়গায়": "Everything in one place",
  "গাইড, আজকের কাজ, খরচের খাতা আর জরুরি নম্বর। ইন্টারনেট ছাড়াও পাবেন।":
    "Guides, today's tasks, the cost diary and helplines. All work offline.",
  "শুরু করুন": "Start",
  "পরবর্তী": "Next",
  "পেছনে": "Back",
  "ধাপ": "Step",
  "এর": "of",
  "শুরু করুন · এখনই": "Start now",

  /* Sign in */
  "আপনার হিসাব তৈরি করুন": "Create your account",
  "শুধু একটি কোড, পাসওয়ার্ড নয়": "Just a code, no password",
  "মোবাইল নম্বর": "Mobile number",
  "কোড পাঠান": "Send code",
  "অথবা": "or",
  "জিমেইল লগইন": "Sign in with Gmail",
  "ডেমো: আসল এসএমএস বা জিমেইল নেই।": "Demo: no real SMS or Gmail.",
  "কোড যাচাই করুন": "Verify the code",
  "ডেমো কোড:": "Demo code:",
  "৪ সংখ্যার কোড": "4-digit code",
  "যাচাই করুন": "Verify",
  "কোড আবার পাঠান": "Send the code again",
  "নম্বর বদলান": "Change number",
  "লগইন ছাড়া চালিয়ে যান": "Continue without signing in",
  "কোড আবার পাঠানো হয়েছে (ডেমো)।": "The code was sent again (demo).",
  "কোড মিলছে না। ডেমো কোড ১২৩৪ লিখুন।": "The code does not match. Enter demo code 1234.",
  "নম্বরে কোড পাঠানো হয়েছে।": "was sent a code.",

  /* Home */
  "কাজ আর খরচের হিসাব": "Tasks and costs",
  "চাষের নিয়ম": "Farming guides",
  "অফলাইনেও পড়া যায়": "Works offline",
  "সংরক্ষিত তথ্য": "Saved",
  "ফোনেই থাকে": "Kept on this phone",
  "৭ দিনের আবহাওয়া": "7-day weather",
  "ডেমো পূর্বাভাস": "Demo forecast",
  "জমির তথ্য দিন": "Add farm details",
  "আমার প্রোফাইল": "My profile",
  "আজকের আবহাওয়া ৩২ ডিগ্রি রোদ": "Today's weather, 32 degrees, sunny",
  "সেটিংস": "Settings",
  "কী সমস্যা, বলুন": "Tell us what is wrong",
  "বলুন, লিখুন বা ছবি দিন": "Speak, type or send a photo",
  "আপনার সমস্যা বলুন": "Tell us your problem",
  "আজকের কাজ": "Today's tasks",
  "জমি তৈরির ধাপে আছেন": "You are preparing the field",
  "জমির তথ্য দিলে আজকের কাজ দেখাবে": "Add farm details to see today's tasks",
  "শতাংশ": "shotangsho",

  /* Farm */
  "জমি তৈরি": "Preparing",
  "চলমান": "Ongoing",
  "আপনার জমির পরামর্শ": "Advice for your field",
  "দেওয়া সার:": "Fertilizer applied:",
  "এখন কী করবেন": "What to do now",
  "শেষ": "done",
  "পরের কাজ": "Next task",
  "বাকি": "Due",
  "আজকের সব কাজ শেষ। নতুন তথ্য দিলে পরের কাজ দেখাবে।":
    "All of today's tasks are done. Add new details to see the next task.",
  "খরচের খাতা": "Cost diary",
  "এখনো কোনো খরচ যোগ করা হয়নি": "No costs added yet",
  "খরচ যোগ করুন": "Add a cost",
  "কী কিনেছেন?": "What did you buy?",
  "টাকার পরিমাণ": "Amount in taka",
  "যেমন: ৫০০": "e.g. 500",
  "এই খরচ যোগ করুন": "Add this cost",
  "খরচ যোগ করলে এখানে তালিকা দেখাবে।": "Your costs will show here.",
  "মোট": "Total",
  "টাকা": "taka",
  "খরচগুলো শুধু এই ফোনে থাকে। কোথাও পাঠানো হয় না।":
    "These costs stay on this phone. Nothing is sent anywhere.",
  "টাকার পরিমাণ লিখুন।": "Enter the amount in taka.",
  "গাছের বয়স": "Plant age",
  "দিন": "days",
  "উল্লেখ নেই": "Not given",
  "জমির তথ্য বদলান": "Change farm details",
  "আমার ধান জমি": "My rice field",
  "তথ্য দেওয়া আছে": "Details added",
  "আগে আপনার জমির তথ্য দিন": "First, add your farm details",
  "আপনার জমির তথ্য দিলে এখানে আজকের কাজ আর পরামর্শ দেখাবে।":
    "Add your farm details to see today's tasks and advice here.",
  "আপনার জমির তথ্য দিন": "Add your farm details",
  "ফসলের অগ্রগতি": "Crop progress",
  "বৃদ্ধি": "Growing",
  "পাকা": "Ripening",

  /* Farm setup */
  "জমিতে কি চাষ শুরু করেছেন?": "Have you started cultivating?",
  "আপনি এখন কোন অবস্থায় আছেন, সেটাই বেছে নিন।":
    "Pick where you are right now.",
  "কোন মৌসুম ও কত দিনের ধান?": "Which season, and how old is the rice?",
  "মৌসুম আর বয়স জানালে কাজগুলো ঠিকঠাক দেখাতে পারব।":
    "Season and age help us show the right tasks.",
  "জমির ধরন ও সেচের অবস্থা কী?": "What is the land type and irrigation?",
  "জমি কেমন আর পানি দেওয়ার ব্যবস্থা আছে কি না জানান।":
    "Tell us about the land and whether you can irrigate.",
  "জমিতে কী কী সার দিয়েছেন?": "Which fertilizers have you applied?",
  "যেগুলো দিয়েছেন, সব বেছে নিন।": "Pick everything you have used.",
  "আপনার নাম, জেলা ও জমির মাপ": "Your name, district and field size",
  "না দিলেও চলবে। দিলে হোম স্ক্রিনে নাম আর জেলা দেখাবে।":
    "Optional. If you add them, your name and district show on the home screen.",
  "আমার জমি সেটআপ": "Farm setup",
  "সেটআপ বাতিল": "Cancel setup",
  "মৌসুম": "Season",
  "রোপণের কত দিন হয়েছে?": "Days since planting?",
  "জমির ধরন": "Land type",
  "সেচের ব্যবস্থা আছে?": "Do you have irrigation?",
  "হ্যাঁ, আছে": "Yes",
  "বৃষ্টির ওপর নির্ভর": "Rain-fed",
  "সার প্রয়োগ": "Fertilizer use",
  "আপনার নাম": "Your name",
  "যেমন: রহিম মিয়া": "e.g. Rahim Mia",
  "জেলা": "District",
  "জমির পরিমাণ (শতাংশ)": "Field size (shotangsho)",
  "তথ্য সেভ করুন": "Save details",
  "পেছনে যান": "Back",

  /* Crop status, seasons, land, fertilizer, districts */
  "জমি তৈরি করছি": "Preparing the field",
  "চারা এখনো লাগাইনি": "Seedlings not planted yet",
  "চারা লাগিয়েছি": "Seedlings planted",
  "মাঠে ধান আছে": "Rice is in the field",
  "আউশ": "Aus",
  "গ্রীষ্মের ধান": "Summer rice",
  "আমন": "Aman",
  "বর্ষার ধান": "Monsoon rice",
  "বোরো": "Boro",
  "শীতের ধান": "Winter rice",
  "উঁচু জমি": "High land",
  "পানি দ্রুত সরে যায়": "Water drains quickly",
  "মাঝারি জমি": "Medium land",
  "সাধারণ ধান চাষের উপযোগী": "Good for usual rice farming",
  "নিচু জমি": "Low land",
  "বৃষ্টির পানি জমে থাকে": "Rainwater collects here",
  "ইউরিয়া": "Urea",
  "টিএসপি": "TSP",
  "এমওপি (পটাশ)": "MOP (potash)",
  "জৈব / গোবর সার": "Organic / cow dung",
  "এখনো দিইনি": "Not yet",
  "দিনাজপুর": "Dinajpur",
  "বগুড়া": "Bogura",
  "সিরাজগঞ্জ": "Sirajganj",
  "নরসিংদী": "Narsingdi",
  "বরিশাল": "Barishal",
  "খুলনা": "Khulna",

  /* Stages, tasks and advice */
  "রোপণ": "Planting",
  "ফুল আসা": "Flowering",
  "কাটা": "Harvest",
  "জমি ভালোভাবে চাষ ও মই দিয়ে সমান করুন": "Plough the field well and level it with a ladder",
  "আইল বেঁধে পানি ধরে রাখার ব্যবস্থা করুন": "Build field ridges to hold water",
  "চারা রোপণের আগে ভিত্তি সার ও জৈব সার মেশানোর প্রস্তুতি নিন":
    "Prepare to mix base fertilizer and organic manure before planting",
  "সুস্থ ও সবল চারা বাছাই করে রোপণের জন্য প্রস্তুত রাখুন":
    "Select healthy, strong seedlings and keep them ready for planting",
  "রোপণের পর জমিতে হালকা ছিপছিপে পানি রাখুন": "Keep a shallow layer of water after planting",
  "মরা চারা থাকলে ৭–১০ দিনের মধ্যে নতুন চারা দিয়ে পূরণ করুন":
    "Replace dead seedlings with new ones within 7–10 days",
  "আগাছা গজাচ্ছে কি না খেয়াল করুন": "Check whether weeds are growing",
  "জমিতে বাড়তি পানি জমে থাকলে সরিয়ে দিন": "Drain any extra standing water",
  "পাতার রঙ হলদে বা দাগযুক্ত হচ্ছে কি না দেখুন": "Check whether leaves are turning yellow or spotted",
  "আগাছা পরিষ্কার করে সারির মাঝে আলো-বাতাস চলাচল রাখুন":
    "Clear weeds so light and air can move between the rows",
  "ধানের শীষ বের হওয়ার সময় জমিতে যেন রস থাকে তা দেখুন":
    "Keep the field moist while the rice ears are forming",
  "পাতা বা শীষে পোকা দেখা যাচ্ছে কি না খেয়াল করুন": "Check leaves and ears for insects",
  "কোনো সন্দেহ হলে কৃষি অফিসের পরামর্শ নিন": "If you are unsure, ask the agriculture office",
  "নিচু জমি হওয়ায় বাড়তি পানি বের করার নালা পরিষ্কার রাখা জরুরি।":
    "Because the land is low, keep the drainage channel clear.",
  "উঁচু জমি হওয়ায় সেচ ও রস ধরে রাখার দিকে খেয়াল রাখুন।":
    "Because the land is high, pay attention to irrigation and keeping moisture in.",
  "মাঝারি জমিতে সময়মতো সেচ ও আগাছা দমন করলে ভালো ফলন পাওয়া যায়।":
    "On medium land, timely irrigation and weed control give a better yield.",
  "চারা রোপণের আগে কৃষি অফিসের পরামর্শ অনুযায়ী ভিত্তি সার ব্যবহার করুন।":
    "Before planting, use base fertilizer as advised by the agriculture office.",
  "এখনো সার না দিয়ে থাকলে গাছের বয়স অনুযায়ী সঠিক মাত্রা কৃষি অফিস থেকে জেনে নিন।":
    "If you have not applied fertilizer yet, ask the agriculture office for the right amount for the plant age.",
  "নিয়মিত পাতার রঙ পর্যবেক্ষণ করুন; অপ্রয়োজনীয় ওষুধ স্প্রে করা থেকে বিরত থাকুন।":
    "Check leaf colour regularly, and avoid unnecessary spraying.",

  /* Result */
  "ফলাফল": "Result",
  "ডেমো ফলাফল": "Demo result",
  "সম্ভাব্য সমস্যা: বাদামি দাগ রোগ": "Likely problem: brown spot disease",
  "সম্ভাবনা: মাঝারি": "Confidence: medium",
  "পাতায় বাদামি দাগ আর জমিতে পানি জমা, দুটোই মিলে যাচ্ছে। নিচের কাজগুলো করুন। নিশ্চিত হতে কৃষি অফিসে কথা বলুন।":
    "Brown spots on the leaves and standing water both match this problem. Do the steps below, then talk to the agriculture office to be sure.",
  "পাতায় বাদামি দাগ আর গাছের বয়স মিলে যাচ্ছে। জমিতে পানি জমে না থাকলেও একই কারণে এমন হতে পারে।":
    "Brown spots on the leaves match the plant age. This can happen even when water does not stand in the field.",
  "শোনানো হচ্ছে...": "Playing...",
  "পুরো উত্তর শুনুন": "Listen to the full answer",
  "কীভাবে বুঝলাম": "How I understood",
  "পাতার ছবি": "Leaf photo",
  "বাদামি গোল দাগ": "Brown round spots",
  "জমির পানি": "Field water",
  "পানি জমে আছে": "Water is standing",
  "পানি জমে নেই": "No standing water",
  "যা দেখা যাচ্ছে": "What I see",
  "সতর্কতা": "Caution",
  "এটি ডেমো ফলাফল, চূড়ান্ত রোগ নির্ণয় নয়।": "This is a demo result, not a final diagnosis.",
  "কোনো ওষুধ দেওয়ার আগে স্থানীয় কৃষি অফিসের পরামর্শ নিন।":
    "Before using any medicine, ask your local agriculture office.",
  "কৃষি অফিসে যোগাযোগ করুন": "Contact the agriculture office",
  "আরও প্রশ্ন করুন": "Ask more questions",
  "আরেকটি ছবি দেখান": "Show another photo",
  "এই উত্তর আপনার ফোনে সেভ করা আছে, অফলাইনেও দেখা যাবে।":
    "This answer is saved on your phone and can be viewed offline.",
  "পাতায় গোলাকার বাদামি দাগ": "Round brown spots on the leaf",
  "দাগের চারপাশে হালকা হলদে রঙ": "A pale yellow ring around the spots",
  "জমিতে পানি জমে আছে": "Water is standing in the field",
  "জমি থেকে বাড়তি পানি সরিয়ে দিন।": "Drain the extra water from the field.",
  "বেশি আক্রান্ত পাতাগুলো তুলে ফেলুন।": "Remove the worst affected leaves.",
  "জমিতে আলো-বাতাস ঢোকার ব্যবস্থা রাখুন।": "Let light and air into the field.",
  "নিশ্চিত হতে পাতা নিয়ে কৃষি অফিসে দেখান।": "Take a leaf to the agriculture office to confirm.",

  /* Talk */
  "কথার ইতিহাস": "Chat history",
  "মুখে বলুন, লিখুন বা ছবি দিন": "Speak, type or send a photo",
  "নতুন": "New",
  "শুনছি, বলুন...": "Listening, go ahead...",
  "বলুন, শুনছি।": "Go ahead, I'm listening.",
  "কী সমস্যা হচ্ছে?": "What is the problem?",
  "বলুন, লিখুন বা পাতার ছবি দিন।": "Speak, type or send a leaf photo.",
  "যেমন বলতে পারেন": "You can say",
  "আঁকা নমুনা (ডেমো)": "Drawn sample (demo)",
  "থামান": "Stop",
  "শুনুন": "Listen",
  "উত্তর তৈরি হচ্ছে...": "Preparing an answer...",
  "পুরো সমাধান দেখুন": "See the full solution",
  "পাতার ছবি দিন": "Send a leaf photo",
  "আপনার সমস্যা লিখুন...": "Type your problem...",
  "আপনার সমস্যা লিখুন": "Type your problem",
  "পাঠান": "Send",
  "থামুন": "Stop",
  "সমাধান দেখুন": "See the solution",
  "বন্ধ করুন": "Close",
  "নতুন কথা শুরু করুন": "Start a new conversation",
  "সংরক্ষিত সব কথা": "See all saved chats",
  "ডেমোতে ক্যামেরা খোলে না। নিচের ছবিগুলোর একটা বেছে নিন।":
    "The demo does not open the camera. Pick one of the photos below.",
  "নমুনা ছবি বাছুন": "Choose a sample photo",
  "ছবি দিলে আরও দুটো প্রশ্ন করবে।":
    "After a photo, there are two short questions.",
  "আমার ধানের পাতায় বাদামি দাগ দেখা যাচ্ছে।": "My rice leaves have brown spots.",
  "আপনার ধানের বয়স কত দিন?": "How many days old is your rice?",
  "জমিতে কি পানি জমে আছে?": "Is water standing in the field?",
  "৪৫ দিন": "45 days",
  "৩০ দিন": "30 days",
  "জানি না": "I don't know",
  "হ্যাঁ": "Yes",
  "না": "No",
  "আমার ধানের পাতায় বাদামি দাগ দেখা যাচ্ছে": "My rice leaves have brown spots",
  "গাছের পাতা হলদে হয়ে যাচ্ছে": "The plant leaves are turning yellow",
  "গাছের পাতা হলদে হয়ে যাচ্ছে।": "The plant leaves are turning yellow.",
  "জমিতে পোকা দেখছি, কী করব?": "I see insects in the field, what should I do?",
  "বাদামি দাগ": "Brown spots",
  "পাতা পোড়া": "Burnt leaf",
  "হলদে পাতা": "Yellow leaf",
  "সম্ভাবনা মাঝারি": "Confidence: medium",
  "পাতায় বাদামি দাগ আর জমিতে পানি জমা থাকার কথা মিলে যাচ্ছে। নিচের ধাপগুলো দেখুন, তারপর নিশ্চিত হতে কৃষি অফিসের সঙ্গে কথা বলুন।":
    "Brown spots on the leaves and standing water both point to this problem. See the steps below, then talk to the agriculture office to be sure.",
  "নিচে পুরো সমাধান দেখুন।": "See the full solution below.",
  "ছবিটা দেখলাম। পাতায় বাদামি দাগ আছে।": "I looked at the photo. The leaf has brown spots.",

  /* Guides */
  "অফলাইনেও দেখা যাবে": "Works offline too",
  "ইন্টারনেট ছাড়াও পড়া আর শোনা যাবে।":
    "Read and listen without internet.",
  "ধানের ছয়টা ধাপ। যেটায় চাপ দেবেন, সেই ধাপের কাজ দেখাবে।":
    "Six stages of rice. Tap one to see its tasks.",
  "বীজতলা": "Seedbed",
  "সমান জমি বেছে নিন আর পরিষ্কার পানি ব্যবহার করুন।": "Choose level land and use clean water.",
  "সমান উচ্চতার জমি বেছে নিন।": "Choose land with an even height.",
  "পরিষ্কার পানি দিয়ে জমি ভিজিয়ে রাখুন।": "Keep the land wet with clean water.",
  "চারাগুলো সমানভাবে ছড়িয়ে দিন।": "Spread the seedlings evenly.",
  "ঠিক বয়সের চারা সমান দূরত্বে লাগান।": "Plant seedlings of the right age at even spacing.",
  "চারা ঠিক বয়সে তুলুন।": "Lift the seedlings at the right age.",
  "সারি মিলিয়ে সমান দূরত্বে লাগান।": "Plant them in straight rows with even spacing.",
  "লাগানোর পর হালকা পানি দিন।": "Give a little water after planting.",
  "নিয়মিত জমি দেখে আসুন, কোনো বদল হলে খেয়াল করুন।":
    "Visit the field regularly and notice any change.",
  "সপ্তাহে অন্তত একবার জমি ঘুরে দেখুন।": "Walk around the field at least once a week.",
  "পাতার রঙ বদলাচ্ছে কি না খেয়াল করুন।": "Check whether the leaf colour is changing.",
  "জমিতে বাড়তি পানি জমতে দেবেন না।": "Do not let extra water collect in the field.",
  "এই সময়ে জমি শুকিয়ে যেতে দেবেন না।": "Do not let the field dry out at this time.",
  "জমি শুকিয়ে যেতে দেবেন না।": "Do not let the field dry out.",
  "পোকা দেখলে পাতা পরীক্ষা করুন।": "If you see insects, check the leaves.",
  "সমস্যা দেখলে কৃষি অফিসে জানান।": "If you see a problem, tell the agriculture office.",
  "ধান পাকলে দানা শক্ত হয়, রঙ হলদে হয়।": "When rice ripens, the grain hardens and turns golden.",
  "দানা শক্ত হয়েছে কি না দেখুন।": "Check whether the grain has hardened.",
  "কাটার আগে আবহাওয়া দেখে নিন।": "Check the weather before harvesting.",
  "পাকা ধান বেশি দিন খেতে ফেলে রাখবেন না।": "Do not leave ripe rice in the field for too long.",
  "শুকনো দিনে কাটুন, তারপর ভালোভাবে শুকান।": "Harvest on a dry day, then dry it well.",
  "শুকনো দিনে ধান কাটুন।": "Harvest the rice on a dry day.",
  "কাটা ধান ভালোভাবে শুকান।": "Dry the harvested rice well.",
  "শুকনো জায়গায় ধান সংরক্ষণ করুন।": "Store the rice in a dry place.",
  "পাতায় সমস্যা দেখছেন?": "See a problem on a leaf?",
  "ছবি দিন বা কথা বলুন, সম্ভাব্য কারণ জানা যাবে।":
    "Send a photo or speak, and you will see likely causes.",

  /* How to use */
  "কীভাবে চালাবেন": "How to use the app",
  "অ্যাপে চারটা বড় কাজ। যেটা জানতে চান, সেটা বেছে নিন।":
    "Four main things. Pick the one you want to learn.",
  "হোম স্ক্রিন ঘুরে দেখুন": "Take a tour of the home screen",
  "হোম স্ক্রিনের কোন বাটন কী কাজ করে, দেখিয়ে দেওয়া হবে।":
    "We will point out what each button on the home screen does.",
  "হোম স্ক্রিন দেখান": "Show the home tour",
  "কাজ": "Task",
  "কথা বলে প্রশ্ন করুন": "Ask by speaking",
  "‘কথা বলুন’ ট্যাবে গিয়ে বড় মাইক বাটনে চাপ দিন।":
    "Open the Talk tab and tap the big mic button.",
  "‘শুনছি’ লেখা এলে সমস্যা বলুন, অথবা নিচের ঘরে লিখুন।":
    "When you see “Listening”, say your problem, or type it in the box below.",
  "উত্তর আবার শুনতে চাইলে ‘শুনুন’ বাটনে চাপ দিন।":
    "To hear the answer again, tap “Listen”.",
  "কথা বলার স্ক্রিনে যান": "Go to the Talk screen",
  "ধানের পাতার ছবি দেখান": "Show a rice leaf photo",
  "‘কথা বলুন’ স্ক্রিনে লেখার ঘরের ক্যামেরা আইকনে চাপুন।":
    "On the Talk screen, tap the camera icon in the text box.",
  "ডেমোতে একটি নমুনা ছবি বেছে নিন।": "In the demo, pick a sample photo.",
  "দুটি ছোট প্রশ্নের উত্তর দিয়ে ‘পুরো সমাধান দেখুন’ চাপুন।":
    "Answer the two short questions and tap “See the full solution”.",
  "জমির কাজ মনে রাখুন": "Keep track of farm work",
  "‘আমার জমি’ ট্যাবে আজকের কাজ দেখুন।": "Open the My farm tab to see today's tasks.",
  "কাজ শেষ হলে পাশের ঘরে টিক দিন।": "Tick the box when a task is done.",
  "‘খরচ যোগ করুন’ চেপে নিজের খরচ লিখুন।": "Tap “Add a cost” to record what you spent.",
  "আমার জমিতে যান": "Go to My farm",
  "নিয়ম পড়ুন, সাহায্য নিন": "Read guides, get help",
  "‘চাষের নিয়ম’ থেকে ধানের যেকোনো ধাপ বেছে নিন।":
    "Choose any rice stage from “Farming guides”.",
  "প্রতিটি ধাপে তিনটি সহজ কাজ ও অডিও আছে।": "Each stage has three simple steps and audio.",
  "নিশ্চিত না হলে ‘সাহায্য’ ট্যাবে জরুরি নম্বর পাবেন।":
    "If you are unsure, the Help tab has emergency numbers.",
  "নিয়মগুলো দেখুন": "See the guides",

  /* Help */
  "অ্যাপ চালানো, জরুরি নম্বর আর সাধারণ প্রশ্ন, সব এখানে।":
    "How to use the app, helplines and common questions, all here.",
  "কীভাবে ব্যবহার করবেন": "How to use it",
  "কোন বাটনে কী কাজ হয়, সহজ ভাষায় ধাপে ধাপে দেখে নিন।":
    "See what each button does, step by step in simple words.",
  "ধাপে ধাপে দেখুন": "See the steps",
  "হোমে দেখান": "Show on home",
  "টিউটোরিয়াল ভিডিও": "Tutorial videos",
  "জরুরি নম্বর": "Emergency numbers",
  "সরকারি": "Government",
  "জেলার কৃষি অফিস": "District agriculture office",
  "জেলা এখনো দেওয়া হয়নি": "District not added yet",
  "জেলার নম্বর জানতে ১৬১২৩ অথবা ৩৩৩-এ কল করুন":
    "Call 16123 or 333 for the district number",
  "কৃষি কল সেন্টার": "Agriculture call centre",
  "লেখার সাইজ, বলার গতি আর ভাইব্রেশন": "Text size, voice speed and vibration",
  "খুলুন": "Open",
  "সাধারণ প্রশ্ন": "Common questions",
  "কল করুন": "Call",
  "চাপলে ফোনের ডায়ালার খুলবে। অ্যাপ নিজে থেকে কল করবে না।":
    "Tapping opens your phone dialler. The app will not call by itself.",
  "ডায়ালার খুলুন": "Open dialler",
  "টিউটোরিয়াল": "Tutorial",
  "ডেমো টিউটোরিয়াল": "Demo tutorial",
  "বিরতি": "Pause",
  "চালান": "Play",
  "পরের ধাপ": "Next step",
  "ডেমোতে ভিডিও ফাইলের বদলে ধাপে ধাপে দেখানো হচ্ছে। আসল ভিডিও পরে যুক্ত হবে।":
    "The demo shows steps instead of a video file. Real videos will be added later.",
  "কীভাবে কথা বলব?": "How do I speak?",
  "‘কথা বলুন’ ট্যাবে যান। নিচের মাইকে চাপ দিন অথবা লেখার ঘরে নিজের সমস্যা লিখুন। ডেমোতে কথোপকথন আগে থেকেই সাজানো।":
    "Open the Talk tab. Tap the mic below or type your problem in the text box. In the demo the conversation is already scripted.",
  "কীভাবে ছবি দেব?": "How do I send a photo?",
  "‘কথা বলুন’ স্ক্রিনে লেখার ঘরের ভেতরের ক্যামেরা আইকনে চাপুন। ডেমোতে আসল ক্যামেরা খোলে না, তাই তিনটি নমুনা ছবি দেওয়া আছে।":
    "On the Talk screen, tap the camera icon inside the text box. The demo does not open a real camera, so three sample photos are provided.",
  "ইন্টারনেট না থাকলে কী চলবে?": "What works without internet?",
  "চাষের নিয়ম, জমির তথ্য আর খরচের খাতা এই ফোনেই থাকে। কথা বলার জন্য ইন্টারনেট লাগবে।":
    "The farming guides, farm details and cost diary stay on this phone. Talking needs internet.",
  "লগইন করতে কী লাগবে?": "What do I need to sign in?",
  "শুধু মোবাইল নম্বর বা জিমেইল। নম্বরে ৪ সংখ্যার কোড যাবে। কোনো পাসওয়ার্ড লাগবে না। ডেমোতে কোডটা পর্দায় দেখায়।":
    "Only a mobile number or Gmail. A 4-digit code goes to the number. No password. The demo shows the code on screen.",
  "কথা বলে সমস্যা বলা": "Telling a problem by voice",
  "৪৫ সেকেন্ড": "45 seconds",
  "‘কথা বলুন’ ট্যাবে যান।": "Open the Talk tab.",
  "নিচের মাইক বাটনে চাপ দিন, ‘শুনছি’ লেখা আসবে।":
    "Tap the mic button below and wait for “Listening”.",
  "সমস্যা বললে অ্যাপ ধাপে ধাপে প্রশ্ন করবে।": "When you say the problem, the app asks questions step by step.",
  "উত্তর শুনতে ‘শুনুন’ বাটনে চাপ দিন।": "Tap “Listen” to hear the answer.",
  "পাতার ছবি দিয়ে সমাধান": "Find a solution with a leaf photo",
  "৪০ সেকেন্ড": "40 seconds",
  "কথা বলার স্ক্রিনে ক্যামেরা আইকনে চাপ দিন।": "On the Talk screen, tap the camera icon.",
  "ডেমোতে নমুনা ছবি থেকে একটি বেছে নিন।": "In the demo, choose one of the sample photos.",
  "ধানের বয়স আর জমির পানি, দুটো প্রশ্নের উত্তর দিন।":
    "Answer the two questions about rice age and field water.",
  "‘পুরো সমাধান দেখুন’ চাপুন।": "Tap “See the full solution”.",
  "জমির কাজ আর খরচ লেখা": "Writing tasks and costs",
  "৫০ সেকেন্ড": "50 seconds",
  "‘আমার জমি’ ট্যাবে যান।": "Open the My farm tab.",
  "‘খরচ যোগ করুন’ চেপে খাত ও টাকা লিখুন।": "Tap “Add a cost” and enter the category and amount.",
  "মোট খরচ আপনার লেখা থেকেই হিসাব হবে।": "The total is calculated only from what you enter.",
  "জাতীয় জরুরি সেবা": "National emergency service",
  "পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স": "Police, fire service and ambulance",
  "ফায়ার সার্ভিস": "Fire service",
  "আগুন ও দুর্ঘটনা": "Fire and accidents",
  "স্বাস্থ্য বাতায়ন": "Health line",
  "ডাক্তারের পরামর্শ": "Doctor's advice",
  "ফসল, পোকা ও সারের পরামর্শ": "Crop, insect and fertilizer advice",
  "সরকারি তথ্য ও সেবা": "Government information and services",
  "জেলা প্রশাসন ও কৃষি অফিসের তথ্য": "District administration and agriculture office information",
  "নারী ও শিশু সহায়তা": "Women and children support",
  "নির্যাতন ও সহায়তা": "Abuse and support",

  /* Settings */
  "পড়া আর শোনার সুবিধা মতো ঠিক করে নিন।":
    "Adjust reading and listening to suit you.",
  "আমার খামার": "My farm",
  "এই তথ্যগুলো আপনার ফোনেই সেভ থাকে।": "These details are saved only on your phone.",
  "নাম": "Name",
  "দেওয়া হয়নি": "Not given",
  "অবস্থা": "Status",
  "জমির পরিমাণ": "Field size",
  "তথ্য বদলান": "Change details",
  "তথ্য দিন": "Add details",
  "লেখার সাইজ": "Text size",
  "বড় করলে পুরো অ্যাপের লেখা বড় দেখাবে।": "Larger text makes the whole app easier to read.",
  "সাধারণ": "Normal",
  "বড়": "Large",
  "আরও বড়": "Larger",
  "শোনার গতি": "Voice speed",
  "উত্তর কত ধীরে শোনাবে।": "How slowly answers are read aloud.",
  "স্বাভাবিক": "Normal",
  "ধীরে": "Slow",
  "যেমন সাধারণত বলেন": "As usually spoken",
  "আস্তে আস্তে শোনাবে": "Read more slowly",
  "মাইক ভাইব্রেশন": "Mic vibration",
  "কথা বলা শুরু বা শেষ হলে ফোন হালকা কাঁপবে।":
    "The phone gives a short buzz when listening starts or stops.",
  "চালু": "On",
  "বন্ধ": "Off",
  "ভাষা": "Language",

  "এখন লেখা": "Text is now",
  "সাইজে আছে।": "size.",

  /* Profile */
  "প্রোফাইল": "Profile",
  "জেলা দেওয়া হয়নি": "District not added",
  "বদলান": "Change",
  "অ্যাকাউন্ট": "Account",
  "লগইন করা নেই": "Not signed in",
  "এই লগইন দিয়েই আপনার তথ্য এক জায়গায় থাকবে।":
    "This sign-in keeps your details in one place.",
  "মোবাইল নম্বর বা জিমেইল দিয়ে ঢুকলে আপনার তথ্য একসাথে থাকে।":
    "Sign in with a mobile number or Gmail to keep your details together.",
  "লগআউট": "Sign out",
  "লগইন করুন": "Sign in",
  "জমির তথ্য": "Farm details",
  "সেচ": "Irrigation",
  "আছে": "Yes",
  "দেওয়া সার": "Fertilizer applied",
  "জমির তথ্য দিলে এখানে মৌসুম, জমির মাপ ও সার দেখাবে।":
    "Add farm details to see season, field size and fertilizer here.",
  "সাহায্য ও জরুরি নম্বর": "Help and emergency numbers",

  /* Saved */
  "আপনার কথা আর পরামর্শ এই ফোনেই থাকে।":
    "Your chats and advice stay on this phone.",
  "সংরক্ষিত কথা": "Saved conversations",
  "এখনো কোনো কথা সংরক্ষিত হয়নি।": "No conversations saved yet.",
  "কোনো উত্তর নেই": "No answer yet",
  "আপনার কথা": "Your conversation",
  "বার্তা": "messages",
  "জমির তথ্য এখনো দেওয়া হয়নি": "Farm details not added yet",
  "পাতায় বাদামি দাগ": "Brown spots on the leaf",
  "পাতা হলদে হয়ে যাচ্ছে": "Leaves turning yellow",
  "নতুন কথা": "New conversation",
  "পাতার ছবি দেখানো হয়েছে": "Leaf photo sent",

  /* Weather */
  "আবহাওয়া": "Weather",
  "আজ থেকে সামনের সাত দিনের ডেমো পূর্বাভাস।": "Demo forecast for the next seven days.",
  "আপনার জেলা": "Your district",
  "সর্বোচ্চ": "High",
  "সর্বনিম্ন": "Low",
  "বৃষ্টি": "Rain",
  "বাতাস": "Wind",
  "আর্দ্রতা": "Humidity",
  "কিমি/ঘণ্টা": "km/h",
  "এই সপ্তাহে": "This week",
  "বৃষ্টির দিন": "Rainy days",
  "৭ দিনের পূর্বাভাস": "7-day forecast",
  "এটি ডেমো পূর্বাভাস।": "This is a demo forecast.",
  "আসল আবহাওয়া সেবা এখনো যুক্ত হয়নি। জরুরি সিদ্ধান্তের আগে স্থানীয় পূর্বাভাস ও কৃষি অফিসের পরামর্শ নিন।":
    "A real weather service is not connected yet. Before important decisions, check your local forecast and ask the agriculture office.",
  "আংশিক মেঘলা": "Partly cloudy",
  "রোদ": "Sunny",
  "মেঘলা": "Cloudy",
  "হালকা বৃষ্টি": "Light rain",
  "বজ্রসহ বৃষ্টি": "Thunderstorms",
  "আজ": "Today",
  "রবি": "Sun",
  "সোম": "Mon",
  "মঙ্গল": "Tue",
  "বুধ": "Wed",
  "বৃহঃ": "Thu",
  "শুক্র": "Fri",
  "শনি": "Sat",
  "রবিবার": "Sunday",
  "সোমবার": "Monday",
  "মঙ্গলবার": "Tuesday",
  "বুধবার": "Wednesday",
  "বৃহস্পতিবার": "Thursday",
  "শুক্রবার": "Friday",
  "শনিবার": "Saturday",

  /* Coach marks */
  "এখানে চাপ দিয়ে কথা বলুন": "Tap here to speak",
  "বড় মাইক বাটনটাই সবচেয়ে সহজ। চাপ দিলে কথা বলা শুরু হবে।":
    "The big mic button is the easiest way. Tap it and start speaking.",
  "এখানে ৭ দিনের আবহাওয়া": "Here is the 7-day weather",
  "সামনের সাত দিনের বৃষ্টি আর তাপমাত্রা একসঙ্গে দেখতে এই অংশে চাপুন।":
    "Tap here to see rain and temperature for the next seven days.",
  "নিচের বার দিয়ে স্ক্রিন বদলান": "Use the bar below to change screens",
  "হোম, কথা বলুন, আমার জমি আর সাহায্য। যেকোনো সময় যেতে পারবেন।":
    "Home, Talk, My farm and Help. You can go to any of them anytime.",
  "অ্যাপ চালানোর পরিচিতি": "App tour",
  "বাদ দিন": "Skip",
  "বুঝেছি": "Got it",

  /* Expense categories and setup labels */
  "বীজ": "Seeds",
  "সার": "Fertilizer",
  "শ্রমিক": "Labour",
  "ওষুধ": "Medicine",
  "অন্যান্য": "Other",
  "জমির অবস্থা": "Field status",
  "রোপণের দিন": "Days since planting",
  "সেচের ব্যবস্থা": "Irrigation",
  "সর্বোচ্চ / সর্বনিম্ন": "High / Low",
  "আঁকা নমুনা ছবি": "Drawn sample photo",
  "আঁকা নমুনা পাতা": "Drawn sample leaf",

  /* Common */
  "ফিরে যান": "Back",
  "আজকের আবহাওয়া": "Today's weather",
  "কৃষি অফিস": "Agriculture office",
  "সেচ ও আগাছা": "Irrigation and weeds",
  "পানি": "Water",
  "ধান": "Rice",
};

/** Bangla is written with two Unicode forms of some letters (য়/য়, ড়/ড়,
    ঢ়/ঢ়). The dictionary may use either, so keys are compared in one form. */
function normalizeBangla(text: string): string {
  return text
    .replace(/\u09AF\u09BC/g, "\u09DF")
    .replace(/\u09A1\u09BC/g, "\u09DC")
    .replace(/\u09A2\u09BC/g, "\u09DD");
}

const EN_LOOKUP: Record<string, string> = Object.fromEntries(
  Object.entries(EN).map(([bangla, english]) => [normalizeBangla(bangla), english]),
);

/** English text for a Bangla string, or the same string when no entry exists. */
export function en(bangla: string): string {
  return EN[bangla] ?? EN_LOOKUP[normalizeBangla(bangla)] ?? bangla;
}

/** One string in the chosen language. */
export function tr(lang: Lang, bangla: string): string {
  return lang === "bn" ? bangla : en(bangla);
}

/** One string in the chosen language, for buttons, tabs and labels where
    showing both languages would make the interface too crowded. */
export function dual(lang: Lang, bangla: string): string {
  return tr(lang, bangla);
}

/**
 * One string in the chosen language. `english` is only needed for a sentence
 * built at run time (a name, a number) that cannot be looked up in the
 * dictionary. `inline` is kept for existing call sites; it no longer changes
 * anything because only one language is rendered.
 */
export function Bi(props: {
  bn: string;
  english?: string;
  inline?: boolean;
  className?: string;
}) {
  const lang = useLang();
  const text = lang === "bn" ? props.bn : (props.english ?? en(props.bn));

  return (
    <span className={props.className} lang={lang}>
      {text}
    </span>
  );
}
