/* Scripted expert consultation content for the demo. Every expert, fee and
   payment here is made up and labelled "নমুনা". Nothing is sent anywhere and no
   real money moves. The scripted expert never names a product, brand or dose. */

export type ExpertId = "sample-1" | "sample-2" | "sample-3";

export type Expert = {
  id: ExpertId;
  name: string;
  topic: string;
  status: string;
  online: boolean;
};

export const EXPERTS: ReadonlyArray<Expert> = [
  {
    id: "sample-1",
    name: "নমুনা এক্সপার্ট ১",
    topic: "ধানের রোগ ও পোকা",
    status: "এখন অনলাইনে",
    online: true,
  },
  {
    id: "sample-2",
    name: "নমুনা এক্সপার্ট ২",
    topic: "সার ও মাটি",
    status: "এখন অনলাইনে",
    online: true,
  },
  {
    id: "sample-3",
    name: "নমুনা এক্সপার্ট ৩",
    topic: "বীজ ও চারা",
    status: "এখন ব্যস্ত",
    online: false,
  },
];

export const EXPERT_BANNER = "এখানকার এক্সপার্ট আর পেমেন্ট আসল নয়।";

export const CONSULT_FEE = "প্রতি পরামর্শ: ১০০ টাকা";

export const WHO_PAYS = {
  title: "পরামর্শের খরচ কে দেবে?",
  sponsor: "স্পনসর দেবে (নমুনা এনজিও)",
  sponsorNote: "কৃষককে কোনো টাকা দিতে হবে না। খরচটা নমুনা এনজিও দেবে।",
  self: "আমি দেব",
  selfNote: "প্রতি পরামর্শ ১০০ টাকা।",
};

export const PAYMENT = {
  title: "পেমেন্ট",
  text: "এখানে আসল টাকা কাটা হবে না। কোনো পিন বা নম্বর দিতে হবে না।",
  action: "পেমেন্ট করুন",
  note: "কোনো আসল ব্যাংক বা মোবাইল ব্যাংক যুক্ত নেই।",
};

/** The card that travels with the case, so the farmer repeats nothing. */
export const CASE_HANDOFF = {
  title: "আপনার কেস এক্সপার্টের কাছে গেছে",
  lines: [
    { label: "সমস্যা", value: "ধানের পাতায় বাদামি দাগ" },
    { label: "ধানের বয়স", value: "৪৫ দিন" },
    { label: "জমিতে পানি", value: "জমে আছে" },
    { label: "AI-র ধারণা", value: "বাদামি দাগ রোগ (মোটামুটি নিশ্চিত)" },
    { label: "ছবি", value: "পাঠানো হয়েছে" },
  ],
  note: "সব আবার বলতে হবে না। AI আপনার কথা আর ছবির সারাংশ পাঠিয়ে দিয়েছে।",
};

/** What the demo expert says. No dose, product or brand, ever. */
export const EXPERT_SCRIPT = {
  intro:
    "আপনার ছবি আর তথ্য দেখলাম। দাগ আরও ছড়িয়েছে কি না দেখা দরকার। জমির আরেক জায়গা থেকে একটা পাতার ছবি পাঠাতে পারবেন?",
  askPhoto: "বুঝলাম। জমির আরেক জায়গা থেকে একটা পাতার ছবি পাঠালে আমি মিলিয়ে দেখতে পারব।",
  photoReply:
    "ছবিটা দেখলাম। নতুন জায়গাতেও দাগ আছে। জমিতে পানি জমে থাকলে বের করে দিন, আর ভেজা পাতা যতটা পারুন সরিয়ে ফেলুন।",
  closing: "ধন্যবাদ। কৃষি অফিসে একটা পাতা দেখালে আরও নিশ্চিত হওয়া যাবে।",
};
