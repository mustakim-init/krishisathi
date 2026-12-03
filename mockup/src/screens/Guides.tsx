import { useState } from "react";
import { Button } from "material/react";
import Card from "../components/Card";
import { ICONS } from "../icons";
import { PhoneHeader } from "../components/PhoneHeader";
import { num } from "../format";
import { playbackMs } from "../settings";
import { Bi, dual, useLang } from "../i18n";

type Stage = {
  id: string;
  title: string;
  summary: string;
  steps: string[];
};

const STAGES: Stage[] = [
  {
    id: "seedbed",
    title: "বীজতলা",
    summary: "সমান জমি বেছে নিন আর পরিষ্কার পানি ব্যবহার করুন।",
    steps: [
      "জমি সমান করে নিন, যাতে সব জায়গায় পানি সমান থাকে।",
      "পরিষ্কার পানি দিয়ে জমি ভিজিয়ে রাখুন।",
      "বীজ সমান করে ছিটিয়ে দিন।",
    ],
  },
  {
    id: "planting",
    title: "রোপণ",
    summary: "ঠিক বয়সের চারা সারি করে সমান দূরে দূরে লাগান।",
    steps: [
      "চারা সময়মতো তুলুন, বেশি পুরোনো হতে দেবেন না।",
      "সারি করে সমান দূরে দূরে লাগান।",
      "লাগানোর পর ছিপছিপে পানি রাখুন।",
    ],
  },
  {
    id: "growth",
    title: "বৃদ্ধি",
    summary: "নিয়মিত জমি দেখুন। কিছু বদলালে খেয়াল রাখুন।",
    steps: [
      "সপ্তাহে অন্তত একবার জমি ঘুরে দেখুন।",
      "পাতার রং বদলাচ্ছে কি না দেখুন।",
      "জমিতে বেশি পানি জমতে দেবেন না।",
    ],
  },
  {
    id: "flowering",
    title: "ফুল আসা",
    summary: "ফুল আসার সময় জমিতে পানি-রস থাকা খুব জরুরি।",
    steps: [
      "জমি যেন শুকিয়ে না যায়, খেয়াল রাখুন।",
      "পোকা দেখলে পাতা আর শীষ ভালো করে দেখুন।",
      "কিছু বুঝতে না পারলে কৃষি অফিসে জানান।",
    ],
  },
  {
    id: "ripening",
    title: "পাকা",
    summary: "ধান পাকলে দানা শক্ত হয়, আর শীষ সোনালি হয়ে আসে।",
    steps: [
      "দানা শক্ত হয়েছে কি না দেখুন।",
      "কাটার আগে আবহাওয়া দেখে নিন।",
      "পাকা ধান বেশি দিন ক্ষেতে ফেলে রাখবেন না।",
    ],
  },
  {
    id: "harvest",
    title: "কাটা",
    summary: "শুকনো দিনে কাটুন, তারপর ভালোভাবে শুকান।",
    steps: [
      "শুকনো দিনে ধান কাটুন।",
      "কাটা ধান রোদে ভালো করে শুকান।",
      "শুকনো জায়গায় ধান রেখে দিন।",
    ],
  },
];

export default function Guides({ onTalk, onBack }: { onTalk: () => void; onBack: () => void }) {
  const lang = useLang();
  const [open, setOpen] = useState<string | null>("growth");
  const [playing, setPlaying] = useState<string | null>(null);

  const listen = (id: string) => {
    setPlaying(id);
    window.setTimeout(
      () => setPlaying((current) => (current === id ? null : current)),
      playbackMs(1800),
    );
  };

  return (
    <section className="view">
      <PhoneHeader title="চাষের নিয়ম" onBack={onBack} />

      <p className="lede">
        <Bi bn="ধান চাষের ছয়টা ধাপ। যেটায় চাপ দেবেন, তার কাজগুলো দেখতে পাবেন।" />
      </p>

      <div className="stages">
        {STAGES.map((stage, index) => {
          const isOpen = open === stage.id;
          return (
            <Card key={stage.id} variant="filled">
              <button
                type="button"
                className="stage__toggle"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : stage.id)}
              >
                <span className="stage__num" aria-hidden="true">
                  {num(lang, index + 1)}
                </span>
                <span className="stage__text">
                  <span className="stage__title">
                    <Bi bn={stage.title} />
                  </span>
                  <span className="stage__summary">
                    <Bi bn={stage.summary} />
                  </span>
                </span>
                <span
                  className={`stage__chevron ${isOpen ? "is-open" : ""}`}
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: ICONS.chevronDown }}
                />
              </button>

              {isOpen && (
                <div className="stage__body">
                  <ol className="steps steps--compact">
                    {stage.steps.map((step) => (
                      <li key={step}>
                        <Bi bn={step} />
                      </li>
                    ))}
                  </ol>
                  <Button variant="text" size="s" icon={ICONS.volume} onClick={() => listen(stage.id)}>
                    {dual(lang, playing === stage.id ? "শোনাচ্ছে..." : "শুনুন")}
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <div className="offline">
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.offline }} />
        <div>
          <p className="offline__title">
            <Bi bn="নেট ছাড়াও দেখা যাবে" />
          </p>
          <p className="offline__sub">
            <Bi bn="ইন্টারনেট না থাকলেও পড়তে আর শুনতে পারবেন।" />
          </p>
        </div>
      </div>

      <Card variant="outlined" className="panel panel--cta">
        <h2 className="panel__title">
          <Bi bn="পাতায় কোনো সমস্যা দেখছেন?" />
        </h2>
        <p>
          <Bi bn="ছবি তুলুন বা মুখে বলুন, কী হতে পারে তা জানতে পারবেন।" />
        </p>
        <Button variant="filled" size="m" icon={ICONS.mic} onClick={onTalk}>
          {dual(lang, "কথা বলুন")}
        </Button>
      </Card>
    </section>
  );
}
