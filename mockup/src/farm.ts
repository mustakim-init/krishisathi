/* The farm profile the farmer fills in. Stored on the device only. */

export type Season = "aus" | "aman" | "boro";
export type CropStatus = "preparing" | "planted";
export type LandType = "high" | "medium" | "low";

export type FarmProfile = {
  name: string;
  district: string;
  status: CropStatus | null;
  season: Season | null;
  /** Days since the seedlings went into the field (when status === "planted"). */
  plantedDays: number | null;
  landType: LandType | null;
  hasIrrigation: boolean | null;
  fertilizers: string[];
  /** Field size in shotangsho (1 shotangsho = 40 sq m). */
  areaShotangsho: number | null;
};

export const EMPTY_PROFILE: FarmProfile = {
  name: "",
  district: "",
  status: null,
  season: null,
  plantedDays: null,
  landType: null,
  hasIrrigation: null,
  fertilizers: [],
  areaShotangsho: null,
};

const PROFILE_KEY = "krishisathi.farmProfile";

export const CROP_STATUSES: ReadonlyArray<{ value: CropStatus; label: string; sub: string }> = [
  { value: "preparing", label: "জমি তৈরি করছি", sub: "চারা এখনো লাগাইনি" },
  { value: "planted", label: "চারা লাগিয়েছি", sub: "মাঠে ধান আছে" },
];

export const SEASONS: ReadonlyArray<{ value: Season; label: string; sub: string }> = [
  { value: "aus", label: "আউশ", sub: "গ্রীষ্মের ধান" },
  { value: "aman", label: "আমন", sub: "বর্ষার ধান" },
  { value: "boro", label: "বোরো", sub: "শুকনো মৌসুমের ধান" },
];

export const LAND_TYPES: ReadonlyArray<{ value: LandType; label: string; sub: string }> = [
  { value: "high", label: "উঁচু জমি", sub: "পানি দ্রুত সরে যায়" },
  { value: "medium", label: "মাঝারি জমি", sub: "বেশি উঁচুও না, বেশি নিচুও না" },
  { value: "low", label: "নিচু জমি", sub: "বৃষ্টির পানি জমে থাকে" },
];

export const FERTILIZER_OPTIONS = [
  "ইউরিয়া",
  "টিএসপি",
  "এমওপি (পটাশ)",
  "জৈব / গোবর সার",
  "এখনো দিইনি",
] as const;

export const DISTRICTS = [
  "দিনাজপুর",
  "বগুড়া",
  "সিরাজগঞ্জ",
  "নরসিংদী",
  "বরিশাল",
  "খুলনা",
] as const;

export const PLANTED_DAYS = [7, 15, 30, 45, 60, 75] as const;
export const AREAS = [10, 20, 33, 50, 100] as const;

export function seasonLabel(season: Season | null): string | null {
  return SEASONS.find((item) => item.value === season)?.label ?? null;
}

export function landLabel(landType: LandType | null): string | null {
  return LAND_TYPES.find((item) => item.value === landType)?.label ?? null;
}

/** True once the farmer has told us their cultivation status or stage. */
export function hasFarm(profile: FarmProfile): boolean {
  return profile.status !== null || profile.plantedDays !== null || profile.season !== null;
}

export type Stage = { label: string; percent: number };

const STAGES: ReadonlyArray<{ until: number; label: string; percent: number }> = [
  { until: 10, label: "রোপণ", percent: 15 },
  { until: 45, label: "বৃদ্ধি", percent: 48 },
  { until: 75, label: "ফুল আসা", percent: 74 },
  { until: 100, label: "পাকা", percent: 90 },
  { until: Number.POSITIVE_INFINITY, label: "কাটা", percent: 100 },
];

export function stageFor(days: number): Stage {
  const band = STAGES.find((item) => days <= item.until) ?? STAGES[STAGES.length - 1];
  return { label: band.label, percent: band.percent };
}

/** Returns tailored tasks based on the farmer's actual profile answers (demo logic). */
export function tasksForProfile(profile: FarmProfile): string[] {
  if (profile.status === "preparing") {
    const tasks = [
      "জমিতে ভালো করে চাষ দিয়ে মই টেনে সমান করে নিন",
      "আইল বেঁধে নিন, যাতে জমিতে পানি ধরে থাকে",
    ];
    if (profile.fertilizers.includes("এখনো দিইনি") || profile.fertilizers.length === 0) {
      tasks.push("চারা লাগানোর আগে জমিতে জৈব সার আর গোড়ার সার দিতে হয়, তার জোগাড় রাখুন");
    } else {
      tasks.push("সুস্থ আর শক্ত চারা বেছে লাগানোর জন্য তৈরি রাখুন");
    }
    return tasks;
  }

  const days = profile.plantedDays ?? 30;
  if (days <= 15) {
    return [
      "চারা লাগানোর পর জমিতে ছিপছিপে পানি রাখুন",
      "মরা চারা থাকলে ৭–১০ দিনের মধ্যে নতুন চারা বসিয়ে ফাঁক ভরে দিন",
      "জমিতে আগাছা হচ্ছে কি না দেখুন",
    ];
  }
  if (days <= 45) {
    return [
      "জমিতে বেশি পানি জমে থাকলে বের করে দিন",
      "পাতা হলদে হচ্ছে বা দাগ পড়ছে কি না দেখুন",
      "আগাছা পরিষ্কার করুন, যাতে সারির মাঝে আলো-বাতাস ঢোকে",
    ];
  }
  return [
    "শীষ বের হওয়ার সময় জমি যেন শুকিয়ে না যায়, খেয়াল রাখুন",
    "পাতায় বা শীষে পোকা আছে কি না দেখুন",
    "কিছু বুঝতে না পারলে কৃষি অফিসে জিজ্ঞেস করুন",
  ];
}

/** The advice is two sentences so each part can be translated on its own. */
export function suggestionPartsForProfile(profile: FarmProfile): { land: string; next: string } {
  const land =
    profile.landType === "low"
      ? "আপনার জমি নিচু, তাই বাড়তি পানি বের হওয়ার নালা পরিষ্কার রাখুন।"
      : profile.landType === "high"
        ? "আপনার জমি উঁচু, তাই সেচ দিন আর জমির রস ধরে রাখার দিকে নজর দিন।"
        : "মাঝারি জমিতে ঠিক সময়ে সেচ দিলে আর আগাছা তুললে ফলন ভালো হয়।";

  const next =
    profile.status === "preparing"
      ? "চারা লাগানোর আগে কৃষি অফিসের পরামর্শ মতো গোড়ার সার দিন।"
      : profile.fertilizers.includes("এখনো দিইনি")
        ? "এখনো সার না দিয়ে থাকলে, ধানের বয়স অনুযায়ী কতটা সার লাগবে তা কৃষি অফিস থেকে জেনে নিন।"
        : "নিয়মিত পাতার রং দেখুন। দরকার ছাড়া ওষুধ স্প্রে করবেন না।";

  return { land, next };
}

export function suggestionForProfile(profile: FarmProfile): string {
  const { land, next } = suggestionPartsForProfile(profile);
  return `${land} ${next}`;
}

function isSeason(value: unknown): value is Season {
  return value === "aus" || value === "aman" || value === "boro";
}

function isStatus(value: unknown): value is CropStatus {
  return value === "preparing" || value === "planted";
}

function isLand(value: unknown): value is LandType {
  return value === "high" || value === "medium" || value === "low";
}

export function readProfile(): FarmProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const saved = JSON.parse(raw) as Partial<FarmProfile>;
    return {
      name: typeof saved.name === "string" ? saved.name : "",
      district: typeof saved.district === "string" ? saved.district : "",
      status: isStatus(saved.status) ? saved.status : null,
      season: isSeason(saved.season) ? saved.season : null,
      plantedDays: typeof saved.plantedDays === "number" ? saved.plantedDays : null,
      landType: isLand(saved.landType) ? saved.landType : null,
      hasIrrigation: typeof saved.hasIrrigation === "boolean" ? saved.hasIrrigation : null,
      fertilizers: Array.isArray(saved.fertilizers)
        ? saved.fertilizers.filter((x): x is string => typeof x === "string")
        : [],
      areaShotangsho: typeof saved.areaShotangsho === "number" ? saved.areaShotangsho : null,
    };
  } catch {
    return EMPTY_PROFILE;
  }
}

export function writeProfile(profile: FarmProfile): void {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* Private mode can block storage; the demo still works without it. */
  }
}
