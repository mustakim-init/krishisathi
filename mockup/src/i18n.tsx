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
  "কথা বলুন": "Talk",
  "জমি": "Farm",
  "আমার জমি": "My farm",
  "সাহায্য": "Help",

  /* Onboarding */
  "ভাষা বেছে নিন": "Choose your language",
  "অ্যাপের সব লেখা এই ভাষায় দেখাবে।": "All the text in the app will be in this language.",
  "বাংলা": "Bangla",
  "ইংরেজি": "English",
  "মুখে বলুন, উত্তর শুনুন": "Speak your problem, hear the answer",
  "মাইকের বাটন চেপে ধানের কী সমস্যা, বলুন। অ্যাপ দু-একটা ছোট প্রশ্ন করে সহজ ভাষায় উত্তর বলে দেবে।":
    "Press the mic button and say what is wrong with your rice. The app asks a couple of short questions, then answers in plain words.",
  "পাতার ছবি তুলুন": "Take a leaf photo",
  "পাতায় দাগ বা পোকা দেখলে কাছ থেকে একটা ছবি তুলুন। ছবি দেখে অ্যাপ আরও দুটো প্রশ্ন করবে।":
    "If you see spots or insects on a leaf, take a close-up photo. The app then asks two more questions.",
  "সবকিছু এক জায়গায়": "Everything in one place",
  "চাষের নিয়ম, আজকের কাজ, খরচের খাতা আর দরকারি ফোন নম্বর। ইন্টারনেট না থাকলেও এগুলো দেখতে পাবেন।":
    "Farming guides, today's tasks, the expense diary and useful phone numbers. You can see them even without internet.",
  "শুরু করুন": "Start",
  "পরের ধাপ": "Next",
  "পেছনে": "Back",
  "ধাপ": "Step",
  "এর": "of",
  "এখনই শুরু করুন": "Start now",

  /* Sign in */
  "অ্যাপে ঢুকুন": "Sign in to the app",
  "পাসওয়ার্ড লাগবে না, শুধু একটা কোড": "No password, just a code",
  "মোবাইল নম্বর": "Mobile number",
  "কোড পাঠান": "Send code",
  "অথবা": "or",
  "জিমেইল দিয়ে ঢুকুন": "Sign in with Gmail",
  "আসল এসএমএস বা জিমেইল যুক্ত নেই।": "Real SMS and Gmail are not connected.",
  "কোডটা লিখুন": "Enter the code",
  "যেকোনো ৪ অঙ্কের কোড চলবে।": "Any 4-digit code works.",
  "৪ অঙ্কের কোড": "4-digit code",
  "নিশ্চিত করুন": "Confirm",
  "আবার কোড পাঠান": "Send the code again",
  "নম্বর বদলান": "Change number",
  "লগইন না করেই চালিয়ে যান": "Continue without signing in",
  "আবার কোড পাঠানো হয়েছে।": "The code was sent again.",
  "নম্বরে একটা কোড পাঠানো হয়েছে।": "A code was sent to the number.",

  /* Home */
  "কাজ আর খরচের হিসাব": "Tasks and costs",
  "চাষের নিয়ম": "Farming guides",
  "নেট ছাড়াও পড়া যায়": "Works without internet",
  "সেভ করা চ্যাট": "Saved chats",
  "ফোনেই জমা থাকে": "Kept on this phone",
  "৭ দিনের আবহাওয়া": "7-day weather",
  "নমুনা পূর্বাভাস": "Sample forecast",
  "নমুনা": "Sample",
  "জমির তথ্য দিন": "Add farm details",
  "আমার প্রোফাইল": "My profile",
  "আজকের আবহাওয়া ৩২ ডিগ্রি রোদ": "Today's weather, 32 degrees, sunny",
  "সেটিংস": "Settings",
  "ধানের কী সমস্যা, বলুন": "What is wrong with your rice?",
  "মুখে বলুন, লিখুন বা ছবি তুলুন": "Speak, type or take a photo",
  "আপনার সমস্যা বলুন": "Tell us your problem",
  "আজকের কাজ": "Today's tasks",
  "এখন জমি তৈরির সময়": "It is time to prepare the field",
  "জমির তথ্য দিলে আজকের কাজ দেখতে পাবেন": "Add farm details to see today's tasks",
  "শতাংশ": "decimal",

  /* Farm */
  "জমি তৈরি": "Preparing",
  "চাষ চলছে": "Cultivating",
  "আপনার জমির জন্য পরামর্শ": "Advice for your field",
  "যে সার দিয়েছেন:": "Fertilizer applied:",
  "এখন কী করবেন": "What to do now",
  "শেষ": "done",
  "পরের কাজ": "Next task",
  "বাকি": "Due",
  "আজকের সব কাজ শেষ। জমির নতুন তথ্য দিলে পরের কাজ দেখতে পাবেন।":
    "All of today's tasks are done. Add new details to see the next task.",
  "খরচের খাতা": "Expense diary",
  "এখনো কোনো খরচ লেখা হয়নি": "No expenses written yet",
  "খরচ লিখুন": "Add an expense",
  "কীসের খরচ?": "What was it for?",
  "কত টাকা?": "How much (taka)?",
  "যেমন: ৫০০": "e.g. 500",
  "খাতায় লিখুন": "Write it in the diary",
  "খরচ লিখলে এখানে তালিকা দেখতে পাবেন।": "Your expenses will be listed here.",
  "মোট": "Total",
  "টাকা": "taka",
  "খরচের হিসাব শুধু আপনার ফোনেই থাকে। কোথাও পাঠানো হয় না।":
    "Your expenses stay only on this phone. Nothing is sent anywhere.",
  "কত টাকা, সেটা লিখুন।": "Enter the amount in taka.",
  "টাকার পরিমাণ লিখুন।": "Enter the amount in taka.",
  "ধানের বয়স": "Rice age",
  "দিন": "days",
  "বলা হয়নি": "Not given",
  "জমির তথ্য বদলান": "Change farm details",
  "আমার ধানের জমি": "My rice field",
  "তথ্য দেওয়া আছে": "Details added",
  "আগে জমির তথ্য দিন": "First, add your farm details",
  "আগে আপনার জমির তথ্য দিন": "First, add your farm details",
  "জমির তথ্য দিলে এখানে আপনার আজকের কাজ আর পরামর্শ দেখতে পাবেন।":
    "Add your farm details to see today's tasks and advice here.",
  "আপনার জমির তথ্য দিন": "Add your farm details",
  "ধান কতটা এগিয়েছে": "How far the rice has come",
  "বৃদ্ধি": "Growing",
  "পাকা": "Ripening",

  /* Farm setup */
  "জমিতে কি চাষ শুরু করেছেন?": "Have you started cultivating?",
  "এখন আপনার জমির যা অবস্থা, সেটা বেছে নিন।":
    "Pick what is true for your field right now.",
  "এখন আপনার জমির যে অবস্থা, সেটা বেছে নিন।":
    "Pick what is true for your field right now.",
  "কোন মৌসুম ও কত দিনের ধান?": "Which season, and how old is the rice?",
  "মৌসুম আর ধানের বয়স জানালে অ্যাপ ঠিক সময়ের কাজগুলো দেখাতে পারবে।":
    "With the season and age, the app can show the right tasks for now.",
  "আপনার জমি কেমন, সেচের ব্যবস্থা আছে কি?": "What is your land like, and can you irrigate?",
  "জমি উঁচু না নিচু, আর সেচ দেওয়ার সুযোগ আছে কি না, জানান।":
    "Tell us whether the land is high or low, and whether you can irrigate.",
  "জমিতে কী কী সার দিয়েছেন?": "Which fertilizers have you applied?",
  "যা যা দিয়েছেন, সবগুলো বেছে নিন।": "Pick everything you have used.",
  "আপনার নাম, জেলা ও জমির মাপ": "Your name, district and field size",
  "না দিলেও চলবে। দিলে হোম স্ক্রিনে নাম আর জেলা দেখাবে।":
    "Optional. If you add them, your name and district show on the home screen.",
  "বাতিল করুন": "Cancel",
  "মৌসুম": "Season",
  "চারা লাগানোর কত দিন হলো?": "How many days since planting?",
  "জমির ধরন": "Land type",
  "সেচের ব্যবস্থা আছে?": "Do you have irrigation?",
  "হ্যাঁ, আছে": "Yes",
  "বৃষ্টির পানিই ভরসা": "Rain-fed",
  "বৃষ্টির ওপর নির্ভর": "Rain-fed",
  "সার দিয়েছেন": "Fertilizer used",
  "আপনার নাম": "Your name",
  "যেমন: রহিম মিয়া": "e.g. Rahim Mia",
  "জেলা": "District",
  "জমির পরিমাণ (শতাংশ)": "Field size (decimal)",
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
  "শুকনো মৌসুমের ধান": "Dry-season rice",
  "উঁচু জমি": "High land",
  "পানি দ্রুত সরে যায়": "Water drains quickly",
  "মাঝারি জমি": "Medium land",
  "বেশি উঁচুও না, বেশি নিচুও না": "Neither too high nor too low",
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
  "জমিতে ভালো করে চাষ দিয়ে মই টেনে সমান করে নিন": "Plough the field well and level it with a plank (moi)",
  "আইল বেঁধে নিন, যাতে জমিতে পানি ধরে থাকে": "Build up the field ridges so the field holds water",
  "চারা লাগানোর আগে জমিতে জৈব সার আর গোড়ার সার দিতে হয়, তার জোগাড় রাখুন":
    "Get organic manure and base fertilizer ready to apply before planting",
  "সুস্থ আর শক্ত চারা বেছে লাগানোর জন্য তৈরি রাখুন":
    "Pick healthy, strong seedlings and keep them ready for planting",
  "চারা লাগানোর পর জমিতে ছিপছিপে পানি রাখুন": "Keep a shallow layer of water in the field after planting",
  "মরা চারা থাকলে ৭–১০ দিনের মধ্যে নতুন চারা বসিয়ে ফাঁক ভরে দিন":
    "If any seedlings died, fill the gaps with new ones within 7–10 days",
  "জমিতে আগাছা হচ্ছে কি না দেখুন": "Check whether weeds are coming up",
  "জমিতে বেশি পানি জমে থাকলে বের করে দিন": "Drain off any extra standing water",
  "পাতা হলদে হচ্ছে বা দাগ পড়ছে কি না দেখুন": "Check whether the leaves are turning yellow or getting spots",
  "আগাছা পরিষ্কার করুন, যাতে সারির মাঝে আলো-বাতাস ঢোকে":
    "Clear the weeds so light and air reach between the rows",
  "শীষ বের হওয়ার সময় জমি যেন শুকিয়ে না যায়, খেয়াল রাখুন":
    "Make sure the field does not dry out while the ears are coming out",
  "পাতায় বা শীষে পোকা আছে কি না দেখুন": "Check the leaves and ears for insects",
  "কিছু বুঝতে না পারলে কৃষি অফিসে জিজ্ঞেস করুন": "If you are not sure, ask the agriculture office",
  "আপনার জমি নিচু, তাই বাড়তি পানি বের হওয়ার নালা পরিষ্কার রাখুন।":
    "Your land is low, so keep the drainage channel clear.",
  "আপনার জমি উঁচু, তাই সেচ দিন আর জমির রস ধরে রাখার দিকে নজর দিন।":
    "Your land is high, so irrigate and take care to keep moisture in.",
  "মাঝারি জমিতে ঠিক সময়ে সেচ দিলে আর আগাছা তুললে ফলন ভালো হয়।":
    "On medium land, timely irrigation and weeding give a better yield.",
  "চারা লাগানোর আগে কৃষি অফিসের পরামর্শ মতো গোড়ার সার দিন।":
    "Before planting, apply base fertilizer as the agriculture office advises.",
  "এখনো সার না দিয়ে থাকলে, ধানের বয়স অনুযায়ী কতটা সার লাগবে তা কৃষি অফিস থেকে জেনে নিন।":
    "If you have not applied fertilizer yet, ask the agriculture office how much is right for the age of your rice.",
  "নিয়মিত পাতার রং দেখুন। দরকার ছাড়া ওষুধ স্প্রে করবেন না।":
    "Check the leaf colour regularly, and do not spray medicine unless needed.",

  /* Result */
  "উত্তর": "Answer",
  "ধানের বাদামি দাগ রোগ হতে পারে": "This may be brown spot disease",
  "মোটামুটি নিশ্চিত": "Fairly sure",
  "পাতায় বাদামি দাগ আছে, জমিতেও পানি জমে আছে। এই দুটো লক্ষণ বাদামি দাগ রোগের সঙ্গে মেলে। নিচের কাজগুলো করুন, আর নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।":
    "There are brown spots on the leaves and water is standing in the field. Both match brown spot disease. Do the steps below, and contact the agriculture office to be sure or for more details.",
  "পাতার বাদামি দাগ আর ধানের বয়সের সঙ্গে এই রোগ মেলে। জমিতে পানি জমে না থাকলেও এটা হতে পারে। নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।":
    "The brown spots and the age of your rice fit this disease. It can happen even when water is not standing in the field. Contact the agriculture office to be sure or for more details.",
  "শোনাচ্ছে...": "Playing...",
  "পুরো উত্তর শুনুন": "Listen to the full answer",
  "কেন এটা মনে হলো": "Why I think so",
  "পাতার ছবি": "Leaf photo",
  "বাদামি গোল দাগ": "Brown round spots",
  "জমির পানি": "Field water",
  "পানি জমে আছে": "Water is standing",
  "পানি জমে নেই": "No standing water",
  "যে লক্ষণ মিলেছে": "Signs that match",
  "কৃষি অফিসে যোগাযোগ করুন": "Contact the agriculture office",
  "আরও প্রশ্ন করুন": "Ask more questions",
  "আরেকটা ছবি তুলুন": "Take another photo",
  "এই উত্তর আপনার ফোনে সেভ হয়েছে। ইন্টারনেট না থাকলেও দেখতে পাবেন।":
    "This answer is saved on your phone. You can see it even without internet.",
  "পাতায় গোল গোল বাদামি দাগ": "Round brown spots on the leaf",
  "দাগের চারপাশে হালকা হলদে ছোপ": "A pale yellow ring around the spots",
  "জমিতে পানি জমে আছে": "Water is standing in the field",
  "জমি থেকে বাড়তি পানি বের করে দিন।": "Drain the extra water from the field.",
  "যে পাতায় অনেক দাগ, সেগুলো তুলে ফেলুন।": "Remove the leaves that have a lot of spots.",
  "সারির মাঝে আলো-বাতাস চলাচলের জায়গা রাখুন।": "Leave room for light and air between the rows.",
  "নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।": "Contact the agriculture office to be sure or for more details.",

  /* Talk */
  "আগের চ্যাট": "Earlier chats",
  "নতুন": "New",
  "বলুন, শুনছি...": "Go ahead, I am listening...",
  "বলুন, শুনছি।": "Go ahead, I'm listening.",
  "ধানের কী সমস্যা?": "What is wrong with your rice?",
  "মুখে বলুন, লিখুন বা পাতার ছবি তুলুন।": "Speak, type or take a photo of a leaf.",
  "যেমন বলতে পারেন": "You can say",
  "থামান": "Stop",
  "শুনুন": "Listen",
  "উত্তর তৈরি হচ্ছে...": "Preparing an answer...",
  "পুরো উত্তর দেখুন": "See the full answer",
  "আপনার সমস্যা লিখুন...": "Type your problem...",
  "আপনার সমস্যা লিখুন": "Type your problem",
  "পাঠান": "Send",
  "থামুন": "Stop",
  "উত্তর দেখুন": "See the answer",
  "বন্ধ করুন": "Close",
  "নতুন চ্যাট শুরু করুন": "Start a new chat",
  "সেভ করা সব চ্যাট": "See all saved chats",
  "এখানে ক্যামেরা খুলবে না। নিচের নমুনা ছবির একটা বেছে নিন।":
    "The camera does not open here. Pick one of the sample photos below.",
  "একটা নমুনা ছবি বেছে নিন": "Choose a sample photo",
  "একটা নমুনা ছবি বেছে নিন।": "Choose a sample photo",
  "ছবি দিলে অ্যাপ আরও দুটো প্রশ্ন করবে।":
    "After you send a photo, the app asks two more questions.",
  "আমার ধানের পাতায় বাদামি দাগ দেখা যাচ্ছে।": "My rice leaves have brown spots.",
  "আপনার ধানের বয়স কত দিন?": "How many days old is your rice?",
  "জমিতে কি পানি জমে আছে?": "Is water standing in the field?",
  "৪৫ দিন": "45 days",
  "৩০ দিন": "30 days",
  "জানি না": "I don't know",
  "হ্যাঁ": "Yes",
  "না": "No",
  "আমার ধানের পাতায় বাদামি দাগ দেখা যাচ্ছে": "My rice leaves have brown spots",
  "ধানের পাতা হলদে হয়ে যাচ্ছে": "My rice leaves are turning yellow",
  "ধানের পাতা হলদে হয়ে যাচ্ছে।": "My rice leaves are turning yellow.",
  "জমিতে পোকা দেখছি, কী করব?": "I see insects in the field, what should I do?",
  "বাদামি দাগ": "Brown spots",
  "পাতা পোড়া": "Burnt leaf",
  "হলদে পাতা": "Yellow leaf",
  "পাতায় বাদামি দাগ আর জমিতে পানি জমে থাকার কথা বললেন। দুটোই বাদামি দাগ রোগের সঙ্গে মেলে। নিচের কাজগুলো করুন, আর নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।":
    "You mentioned brown spots on the leaves and standing water in the field. Both match brown spot disease. Do the steps below, and contact the agriculture office to be sure or for more details.",
  "নিচে পুরো উত্তর দেখুন।": "See the full answer below.",
  "ছবিটা দেখলাম। পাতায় বাদামি দাগ আছে।": "I looked at the photo. The leaf has brown spots.",

  /* Guides */
  "নেট ছাড়াও দেখা যাবে": "Works without internet too",
  "ইন্টারনেট না থাকলেও পড়তে আর শুনতে পারবেন।":
    "You can read and listen even without internet.",
  "ধান চাষের ছয়টা ধাপ। যেটায় চাপ দেবেন, তার কাজগুলো দেখতে পাবেন।":
    "Six stages of growing rice. Tap one to see what to do.",
  "বীজতলা": "Seedbed",
  "সমান জমি বেছে নিন আর পরিষ্কার পানি ব্যবহার করুন।": "Choose level land and use clean water.",
  "জমি সমান করে নিন, যাতে সব জায়গায় পানি সমান থাকে।": "Level the bed so the water stays even everywhere.",
  "পরিষ্কার পানি দিয়ে জমি ভিজিয়ে রাখুন।": "Keep the land wet with clean water.",
  "বীজ সমান করে ছিটিয়ে দিন।": "Scatter the seeds evenly.",
  "ঠিক বয়সের চারা সারি করে সমান দূরে দূরে লাগান।": "Plant seedlings of the right age in rows, evenly spaced.",
  "চারা সময়মতো তুলুন, বেশি পুরোনো হতে দেবেন না।": "Lift the seedlings on time. Do not let them get too old.",
  "সারি করে সমান দূরে দূরে লাগান।": "Plant in straight rows with even gaps.",
  "লাগানোর পর ছিপছিপে পানি রাখুন।": "Keep a shallow layer of water after planting.",
  "নিয়মিত জমি দেখুন। কিছু বদলালে খেয়াল রাখুন।":
    "Visit the field regularly and watch for any change.",
  "সপ্তাহে অন্তত একবার জমি ঘুরে দেখুন।": "Walk around the field at least once a week.",
  "পাতার রং বদলাচ্ছে কি না দেখুন।": "Check whether the leaf colour is changing.",
  "জমিতে বেশি পানি জমতে দেবেন না।": "Do not let too much water stand in the field.",
  "ফুল আসার সময় জমিতে পানি-রস থাকা খুব জরুরি।": "Moisture in the field matters a lot while the rice is flowering.",
  "জমি যেন শুকিয়ে না যায়, খেয়াল রাখুন।": "Make sure the field does not dry out.",
  "পোকা দেখলে পাতা আর শীষ ভালো করে দেখুন।": "If you see insects, look closely at the leaves and ears.",
  "কিছু বুঝতে না পারলে কৃষি অফিসে জানান।": "If you cannot tell what it is, tell the agriculture office.",
  "ধান পাকলে দানা শক্ত হয়, আর শীষ সোনালি হয়ে আসে।": "When rice ripens, the grain hardens and the ears turn golden.",
  "দানা শক্ত হয়েছে কি না দেখুন।": "Check whether the grain has hardened.",
  "কাটার আগে আবহাওয়া দেখে নিন।": "Check the weather before harvesting.",
  "পাকা ধান বেশি দিন ক্ষেতে ফেলে রাখবেন না।": "Do not leave ripe rice in the field for too long.",
  "শুকনো দিনে কাটুন, তারপর ভালোভাবে শুকান।": "Harvest on a dry day, then dry it well.",
  "শুকনো দিনে ধান কাটুন।": "Harvest the rice on a dry day.",
  "কাটা ধান রোদে ভালো করে শুকান।": "Dry the harvested rice well in the sun.",
  "শুকনো জায়গায় ধান রেখে দিন।": "Store the rice in a dry place.",
  "পাতায় কোনো সমস্যা দেখছেন?": "Seeing a problem on a leaf?",
  "ছবি তুলুন বা মুখে বলুন, কী হতে পারে তা জানতে পারবেন।":
    "Take a photo or speak, and you can find out what it might be.",

  /* How to use */
  "কীভাবে চালাবেন": "How to use the app",
  "অ্যাপে চারটা বড় কাজ। যেটা জানতে চান, সেটা বেছে নিন।":
    "Four main things. Pick the one you want to learn.",
  "হোম স্ক্রিন ঘুরে দেখুন": "Take a tour of the home screen",
  "হোম স্ক্রিনের কোন বাটনে কী হয়, এক এক করে দেখানো হবে।":
    "We will show you, one by one, what each button on the home screen does.",
  "ঘুরে দেখুন": "Start the tour",
  "কাজ": "Task",
  "কথা বলে প্রশ্ন করুন": "Ask by speaking",
  "হোম স্ক্রিনে গিয়ে বড় মাইক বাটনে চাপ দিন।":
    "Go to the home screen and tap the big mic button.",
  "‘শুনছি’ লেখা এলে সমস্যা বলুন, অথবা নিচের ঘরে লিখুন।":
    "When you see “Listening”, say your problem, or type it in the box below.",
  "উত্তর আবার শুনতে চাইলে ‘শুনুন’ বাটনে চাপ দিন।":
    "To hear the answer again, tap “Listen”.",
  "কথা বলার স্ক্রিনে যান": "Go to the Talk screen",
  "ধানের পাতার ছবি তুলুন": "Take a photo of a rice leaf",
  "কথা বলুন স্ক্রিনে লেখার ঘরের ক্যামেরা আইকনে চাপুন।":
    "On the Talk screen, tap the camera icon in the text box.",
  "দুটো ছোট প্রশ্নের উত্তর দিয়ে ‘পুরো উত্তর দেখুন’ চাপুন।":
    "Answer the two short questions and tap ‘See the full answer’.",
  "জমির কাজ মনে রাখুন": "Keep track of farm work",
  "‘আমার জমি’ ট্যাবে আজকের কাজ দেখুন।": "Open the My farm tab to see today's tasks.",
  "কাজ শেষ হলে পাশের ঘরে টিক দিন।": "Tick the box when a task is done.",
  "‘খরচ লিখুন’ চেপে আপনার খরচ লিখে রাখুন।": "Tap ‘Add an expense’ to write down what you spent.",
  "আমার জমিতে যান": "Go to My farm",
  "নিয়ম পড়ুন, সাহায্য নিন": "Read guides, get help",
  "‘চাষের নিয়ম’ থেকে ধানের যেকোনো ধাপ বেছে নিন।":
    "Choose any rice stage from “Farming guides”.",
  "প্রতি ধাপে তিনটা সহজ কাজ আছে, শুনতেও পারবেন।": "Each stage has three simple steps, and you can listen to them too.",
  "বুঝতে না পারলে ‘সাহায্য’ ট্যাবে দরকারি ফোন নম্বর পাবেন।":
    "If you are not sure, the Help tab has useful phone numbers.",
  "চাষের নিয়ম দেখুন": "See the farming guides",

  /* Help */
  "অ্যাপ চালানোর নিয়ম, দরকারি ফোন নম্বর আর সবার প্রশ্নের উত্তর, সব এখানে।":
    "How to use the app, useful phone numbers and answers to common questions, all here.",
  "কীভাবে ব্যবহার করবেন": "How to use it",
  "কোন বাটনে কী কাজ হয়, সহজ ভাষায় ধাপে ধাপে দেখে নিন।":
    "See what each button does, step by step in simple words.",
  "ধাপে ধাপে দেখুন": "See the steps",
  "হোমে ঘুরে দেখুন": "Tour the home screen",
  "ভিডিও দেখে শিখুন": "Learn by video",
  "দরকারি ফোন নম্বর": "Useful phone numbers",
  "সরকারি": "Government",
  "জেলার কৃষি অফিস": "District agriculture office",
  "জেলা এখনো দেওয়া হয়নি": "District not added yet",
  "জেলার নম্বর জানতে ১৬১২৩ অথবা ৩৩৩-এ কল করুন":
    "Call 16123 or 333 for the district number",
  "কৃষি কল সেন্টার": "Agriculture call centre",
  "লেখার সাইজ, শোনার গতি আর ভাইব্রেশন": "Text size, voice speed and vibration",
  "খুলুন": "Open",
  "অনেকে যা জানতে চান": "Questions people often ask",
  "কল করুন": "Call",
  "চাপলে ফোনের ডায়ালার খুলবে। অ্যাপ নিজে থেকে কল করবে না।":
    "Tapping opens your phone dialler. The app will not call by itself.",
  "ডায়ালার খুলুন": "Open dialler",
  "দেখে শেখা": "Learn",
  "একটু থামান": "Pause",
  "চালু করুন": "Play",
  "ভিডিওর বদলে ধাপগুলো এক এক করে দেখানো হচ্ছে। আসল ভিডিও পরে যোগ হবে।":
    "The steps are shown one by one instead of a video. Real videos will be added later.",
  "কীভাবে কথা বলব?": "How do I speak?",
  "হোম স্ক্রিনের বড় মাইকে চাপ দিন, অথবা লেখার ঘরে আপনার সমস্যা লিখুন। প্রশ্ন আর উত্তর আগে থেকেই ঠিক করা আছে।":
    "Tap the big mic on the home screen, or type your problem in the text box. The questions and answers are set in advance.",
  "কীভাবে ছবি দেব?": "How do I send a photo?",
  "কথা বলুন স্ক্রিনে লেখার ঘরের ভেতরের ক্যামেরা আইকনে চাপুন। এখানে আসল ক্যামেরা খোলে না, তাই তিনটা নমুনা ছবি দেওয়া আছে।":
    "On the Talk screen, tap the camera icon inside the text box. The camera does not open here, so three sample photos are provided.",
  "ইন্টারনেট না থাকলে কী চলবে?": "What works without internet?",
  "চাষের নিয়ম, জমির তথ্য আর খরচের খাতা এই ফোনেই থাকে। প্রশ্ন করতে ইন্টারনেট লাগবে।":
    "The farming guides, farm details and expense diary stay on this phone. Asking a question needs internet.",
  "লগইন করতে কী লাগবে?": "What do I need to sign in?",
  "শুধু মোবাইল নম্বর বা জিমেইল লাগবে। নম্বরে ৪ অঙ্কের কোড যাবে। পাসওয়ার্ড লাগবে না। কোডটা পর্দাতেই দেখানো হয়।":
    "Only a mobile number or Gmail. A 4-digit code is sent to the number. No password. The code is shown on screen.",
  "মুখে বলে সমস্যা জানানো": "Telling your problem by voice",
  "৪৫ সেকেন্ড": "45 seconds",
  "হোম স্ক্রিনের বড় মাইকে চাপ দিন।": "Tap the big mic on the home screen.",
  "নিচের মাইক বাটনে চাপ দিন, ‘শুনছি’ লেখা আসবে।":
    "Tap the mic button below and wait for “Listening”.",
  "সমস্যা বললে অ্যাপ এক এক করে প্রশ্ন করবে।": "After you say the problem, the app asks questions one by one.",
  "উত্তর শুনতে ‘শুনুন’ বাটনে চাপ দিন।": "Tap “Listen” to hear the answer.",
  "পাতার ছবি তুলে উত্তর পান": "Get an answer with a leaf photo",
  "৪০ সেকেন্ড": "40 seconds",
  "কথা বলার স্ক্রিনে ক্যামেরা আইকনে চাপ দিন।": "On the Talk screen, tap the camera icon.",
  "ধানের বয়স আর জমির পানি, দুটো প্রশ্নের উত্তর দিন।":
    "Answer the two questions about rice age and field water.",
  "‘পুরো উত্তর দেখুন’ চাপুন।": "Tap ‘See the full answer’.",
  "জমির কাজ আর খরচ লেখা": "Writing tasks and costs",
  "৫০ সেকেন্ড": "50 seconds",
  "‘আমার জমি’ ট্যাবে যান।": "Open the My farm tab.",
  "‘খরচ লিখুন’ চেপে কীসের খরচ আর কত টাকা, লিখুন।": "Tap ‘Add an expense’ and write what it was for and how much.",
  "আপনি যা লিখবেন, তা যোগ করেই মোট খরচ দেখানো হবে।": "The total is added up from what you write.",
  "জাতীয় জরুরি সেবা": "National emergency service",
  "পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স": "Police, fire service and ambulance",
  "ফায়ার সার্ভিস": "Fire service",
  "আগুন ও দুর্ঘটনা": "Fire and accidents",
  "স্বাস্থ্য বাতায়ন": "Health line",
  "ডাক্তারের পরামর্শ": "Doctor's advice",
  "ফসল, পোকা ও সারের পরামর্শ": "Crop, insect and fertilizer advice",
  "সরকারি তথ্য ও সেবা": "Government information and services",
  "জেলা প্রশাসন ও কৃষি অফিসের তথ্য": "District administration and agriculture office information",

  /* Settings */
  "নিজের সুবিধা মতো লেখার সাইজ আর শোনার গতি ঠিক করে নিন।":
    "Set the text size and voice speed the way you like.",
  "এই তথ্যগুলো আপনার ফোনেই সেভ থাকে।": "These details are saved only on your phone.",
  "নাম": "Name",
  "দেওয়া হয়নি": "Not given",
  "অবস্থা": "Status",
  "জমির পরিমাণ": "Field size",
  "তথ্য বদলান": "Change details",
  "তথ্য দিন": "Add details",
  "লেখার সাইজ": "Text size",
  "বড় করলে অ্যাপের সব লেখা বড় দেখাবে।": "Larger text makes everything in the app easier to read.",
  "সাধারণ": "Normal",
  "বড়": "Large",
  "আরও বড়": "Larger",
  "শোনার গতি": "Voice speed",
  "উত্তর কত ধীরে শোনানো হবে।": "How slowly answers are read aloud.",
  "স্বাভাবিক": "Normal",
  "ধীরে": "Slow",
  "সাধারণ কথার মতো": "Like normal speech",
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
  "এই লগইনে আপনার তথ্য এক জায়গায় থাকবে।":
    "Your details stay in one place with this sign-in.",
  "মোবাইল নম্বর বা জিমেইল দিয়ে ঢুকলে আপনার তথ্য এক জায়গায় থাকবে।":
    "Sign in with a mobile number or Gmail to keep your details in one place.",
  "লগআউট": "Sign out",
  "লগইন করুন": "Sign in",
  "জমির তথ্য": "Farm details",
  "সেচ": "Irrigation",
  "আছে": "Yes",
  "দেওয়া সার": "Fertilizer applied",
  "জমির তথ্য দিলে এখানে মৌসুম, জমির মাপ ও সার দেখাবে।":
    "Add farm details to see season, field size and fertilizer here.",
  "সাহায্য ও ফোন নম্বর": "Help and phone numbers",

  /* Saved */
  "আপনার চ্যাট আর পাওয়া পরামর্শ এই ফোনেই থাকে।":
    "Your chats and the advice you got stay on this phone.",
  "এখনো কোনো চ্যাট সেভ হয়নি।": "No chats saved yet.",
  "এখনো উত্তর পাওয়া যায়নি": "No answer yet",
  "আপনার চ্যাট": "Your chat",
  "বার্তা": "messages",
  "জমির তথ্য এখনো দেওয়া হয়নি": "Farm details not added yet",
  "পাতায় বাদামি দাগ": "Brown spots on the leaf",
  "পাতা হলদে হয়ে যাচ্ছে": "Leaves turning yellow",
  "নতুন চ্যাট": "New chat",
  "পাতার ছবি দেওয়া হয়েছে": "Leaf photo sent",

  /* Weather */
  "আবহাওয়া": "Weather",
  "আজ থেকে পরের সাত দিনের পূর্বাভাস।": "The forecast for the next seven days, starting today.",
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
  "এখানে আসল আবহাওয়ার খবর নেই, শুধু নমুনা। সার বা ওষুধ দেওয়ার মতো কাজের আগে স্থানীয় পূর্বাভাস দেখুন, আর কৃষি অফিসে জিজ্ঞেস করুন।":
    "The real weather service is not connected yet. Before jobs like applying fertilizer or medicine, check the local forecast and ask the agriculture office.",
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
  "বড় মাইক বাটনে চাপ দিলেই কথা বলা শুরু হবে। এটাই সবচেয়ে সহজ উপায়।":
    "Tap the big mic button and start speaking. It is the easiest way.",
  "এখানে ৭ দিনের আবহাওয়া": "Here is the 7-day weather",
  "পরের সাত দিনের বৃষ্টি আর তাপমাত্রা দেখতে এখানে চাপুন।":
    "Tap here to see rain and temperature for the next seven days.",
  "নিচের বাটন দিয়ে এক স্ক্রিন থেকে আরেক স্ক্রিনে যান": "Use the buttons below to move between screens",
  "হোম, এক্সপার্ট, আমার জমি আর সাহায্য। যখন খুশি যেকোনোটায় যেতে পারবেন।":
    "Home, Expert, My farm and Help. You can go to any of them whenever you like.",
  "অ্যাপ ঘুরে দেখুন": "App tour",
  "বাদ দিন": "Skip",
  "বুঝেছি": "Got it",

  /* Expense categories and setup labels */
  "বীজ": "Seeds",
  "সার": "Fertilizer",
  "মজুরি": "Labour",
  "ওষুধ": "Medicine",
  "অন্যান্য": "Other",
  "জমির অবস্থা": "Field status",
  "চারা লাগানোর পর কত দিন": "Days since planting",
  "সেচের ব্যবস্থা": "Irrigation",
  "সর্বোচ্চ / সর্বনিম্ন": "High / Low",
  "আঁকা নমুনা ছবি": "Drawn sample photo",
  "আঁকা নমুনা পাতা": "Drawn sample leaf",

  /* Expert consultations */
  "এক্সপার্ট": "Expert",
  "কৃষি বিশেষজ্ঞের সাথে সরাসরি কথা বলুন।": "Talk directly to an agriculture expert.",
  "AI-কে জিজ্ঞেস করুন": "Ask the AI",
  "নমুনা এক্সপার্ট ১": "Sample expert 1",
  "নমুনা এক্সপার্ট ২": "Sample expert 2",
  "নমুনা এক্সপার্ট ৩": "Sample expert 3",
  "ধানের রোগ ও পোকা": "Rice diseases and pests",
  "সার ও মাটি": "Fertilizer and soil",
  "বীজ ও চারা": "Seed and seedlings",
  "এখন অনলাইনে": "Online now",
  "এখন ব্যস্ত": "Busy now",
  "চ্যাট করুন": "Chat",
  "অডিও কল": "Call",
  "প্রতি পরামর্শ: ১০০ টাকা": "Per consultation: 100 taka",
  "তিনজনই নমুনা। এখানে কোনো আসল বিশেষজ্ঞের নাম বা যোগ্যতা নেই।":
    "All three are samples. No real expert names or qualifications appear here.",
  "পরামর্শের খরচ কে দেবে?": "Who will pay for the consultation?",
  "প্রোগ্রামের কোটা থেকে (নমুনা এনজিও)": "From the programme quota (sample NGO)",
  "আপনি নমুনা এনজিও প্রোগ্রামের সদস্য। এই মৌসুমে ২টা পরামর্শ বিনা খরচে পাবেন, ১টা বাকি আছে।":
    "You are a member of the sample NGO programme. You get 2 free consultations this season, and 1 is left.",
  "আমি দেব": "I will pay",
  "প্রোগ্রামের কোটা শেষ হলে বা প্রোগ্রামের বাইরে হলে প্রতি পরামর্শ ১০০ টাকা।":
    "If the programme quota is used up, or you are not in a programme, each consultation costs 100 taka.",
  "পেমেন্ট": "Payment",
  "এখানে আসল টাকা কাটা হবে না। কোনো পিন বা নম্বর দিতে হবে না।":
    "No real money is taken here. You do not need a PIN or a number.",
  "পেমেন্ট করুন": "Make the payment",
  "কোনো আসল ব্যাংক বা মোবাইল ব্যাংক যুক্ত নেই।":
    "No real bank or mobile bank is connected.",
  "মোবাইল ব্যাংক": "Mobile banking",

  /* Expert case card and chat */
  "আপনার কেস এক্সপার্টের কাছে গেছে": "Your case has gone to the expert",
  "সমস্যা": "Problem",
  "জমিতে পানি": "Field water",
  "AI-র ধারণা": "The AI's guess",
  "ছবি": "Photo",
  "ধানের পাতায় বাদামি দাগ": "Brown spots on the rice leaf",
  "জমে আছে": "Standing",
  "বাদামি দাগ রোগ (মোটামুটি নিশ্চিত)": "Brown spot disease (fairly sure)",
  "পাঠানো হয়েছে": "Sent",
  "সব আবার বলতে হবে না। AI আপনার কথা আর ছবির সারাংশ পাঠিয়ে দিয়েছে।":
    "You do not have to repeat everything. The AI sent your words and a summary of the photo.",
  "এক্সপার্ট চ্যাট": "Expert chat",
  "আপনার ছবি আর তথ্য দেখলাম। দাগ আরও ছড়িয়েছে কি না দেখা দরকার। জমির আরেক জায়গা থেকে একটা পাতার ছবি পাঠাতে পারবেন?":
    "I have seen your photo and the details. We need to check whether the spots have spread. Can you send a photo of a leaf from another part of the field?",
  "বুঝলাম। জমির আরেক জায়গা থেকে একটা পাতার ছবি পাঠালে আমি মিলিয়ে দেখতে পারব।":
    "Understood. Send a leaf photo from another part of the field and I can compare.",
  "ছবিটা দেখলাম। নতুন জায়গাতেও দাগ আছে। জমিতে পানি জমে থাকলে বের করে দিন, আর ভেজা পাতা যতটা পারুন সরিয়ে ফেলুন।":
    "I looked at the photo. The new spot has the marks too. Drain any standing water and remove as many wet leaves as you can.",
  "ধন্যবাদ। আরও নিশ্চিত হতে চাইলে কৃষি অফিসে যোগাযোগ করুন।":
    "Thank you. If you want to be more sure, contact the agriculture office.",
  "এক্সপার্টকে লিখুন...": "Write to the expert...",
  "এক্সপার্টকে লিখুন": "Write to the expert",

  /* Expert audio call */
  "কল হচ্ছে...": "Calling...",
  "মিউট": "Mute",
  "আনমিউট": "Unmute",
  "কল শেষ করুন": "End call",
  "এখানে আসল কল হয় না।": "No real call happens here.",

  /* Answer screen */
  "সতর্কতা": "Caution",
  "নিশ্চিত না হয়ে কোনো ওষুধ স্প্রে করবেন না।": "Do not spray any medicine until you are sure.",
  "ওষুধ লাগলে আগে কৃষি অফিসে জিজ্ঞেস করুন।": "If a medicine is needed, ask the agriculture office first.",
  "এক্সপার্টের সাথে কথা বলুন": "Talk to an expert",
  "এখনই, আপনার ছবি আর কথাগুলো দেখে": "Right now, with your photos and what you told the app",
  "কৃষি অফিসে ফোন করুন (১৬১২৩ / ৩৩৩)": "Call the agriculture office (16123 / 333)",

  /* Sponsor card */
  "স্পনসরড": "Sponsored",
  "নমুনা অ্যাগ্রো": "Sample Agro",
  "নমুনা ছত্রাকনাশক": "Sample fungicide",
  "এই জায়গায় স্পনসরের বিজ্ঞাপন দেখানো হয়। এটা বিজ্ঞাপন, উত্তর বদলায় না।":
    "A sponsor's ad is shown here. It is an ad and does not change the answer.",
  "কৃষি অফিসে জিজ্ঞেস করুন": "Ask the agriculture office",

  /* Common */
  "ফিরে যান": "Back",
  "লেখার সাইজ, বলার গতি আর ভাইব্রেশন": "Text size, speaking speed and vibration",
  "সাধারণ প্রশ্ন": "Common questions",
  "ছোট প্রশ্নের উত্তরগুলো দিয়ে ‘পুরো উত্তর দেখুন’ চাপুন।":
    "Answer the short questions and tap ‘See the full answer’.",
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
