import { useState } from "react";
import { Button } from "material/react";
import Card from "../components/Card";
import { ICONS } from "../icons";
import { PhoneHeader } from "../components/PhoneHeader";
import { type CaseAnswers } from "../data/demo";
import { playbackMs } from "../settings";
import { Bi, dual, useLang } from "../i18n";
const SYMPTOMS = [
  "পাতায় গোল গোল বাদামি দাগ",
  "দাগের চারপাশে হালকা হলদে ছোপ",
  "জমিতে পানি জমে আছে",
];

const STEPS = [
  "জমি থেকে বাড়তি পানি বের করে দিন।",
  "যে পাতায় অনেক দাগ, সেগুলো তুলে ফেলুন।",
  "সারির মাঝে আলো-বাতাস চলাচলের জায়গা রাখুন।",
  "নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।",
];

export default function Result({
  answers,
  onAsk,
  onHelp,
  onExpert,
  onRetake,
  onBack,
}: {
  answers: CaseAnswers;
  onAsk: () => void;
  onHelp: () => void;
  onExpert: () => void;
  onRetake: () => void;
  onBack: () => void;
}) {
  const lang = useLang();
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(true);
    window.setTimeout(() => setPlaying(false), playbackMs(2200));
  };

  const water = answers.standingWater === "না" ? "পানি জমে নেই" : "পানি জমে আছে";

  return (
    <section className="view">
      <PhoneHeader title="উত্তর" onBack={onBack} />

      <div className="verdict">
        <h2 className="verdict__title">
          <Bi bn="ধানের বাদামি দাগ রোগ হতে পারে" />
        </h2>
        <span className="pill">
          <Bi bn="মোটামুটি নিশ্চিত" inline />
        </span>
        <p className="verdict__body">
          <Bi
            bn={
              answers.standingWater === "না"
                ? "পাতার বাদামি দাগ আর ধানের বয়সের সঙ্গে এই রোগ মেলে। জমিতে পানি জমে না থাকলেও এটা হতে পারে। নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।"
                : "পাতায় বাদামি দাগ আছে, জমিতেও পানি জমে আছে। এই দুটো লক্ষণ বাদামি দাগ রোগের সঙ্গে মেলে। নিচের কাজগুলো করুন, আর নিশ্চিত হতে বা বিস্তারিত জানতে কৃষি অফিসে যোগাযোগ করুন।"
            }
          />
        </p>
        <Button variant="filled" size="m" icon={ICONS.volume} onClick={play}>
          {dual(lang, playing ? "শোনাচ্ছে..." : "পুরো উত্তর শুনুন")}
        </Button>
      </div>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="কেন এটা মনে হলো" />
        </h2>
        <dl className="reasons">
          <div className="reasons__row">
            <dt>
              <Bi bn="পাতার ছবি" inline />
            </dt>
            <dd>
              <Bi bn="বাদামি গোল দাগ" />
            </dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="ধানের বয়স" inline />
            </dt>
            <dd>
              <Bi bn={answers.age} />
            </dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="জমির পানি" inline />
            </dt>
            <dd>
              <Bi bn={water} />
            </dd>
          </div>
        </dl>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="যে লক্ষণ মিলেছে" />
        </h2>
        <ul className="tick-list">
          {SYMPTOMS.map((item) => (
            <li key={item}>
              <span className="tick-list__dot" aria-hidden="true" />
              <Bi bn={item} />
            </li>
          ))}
        </ul>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="এখন কী করবেন" />
        </h2>
        <ol className="steps">
          {STEPS.map((item) => (
            <li key={item}>
              <Bi bn={item} />
            </li>
          ))}
        </ol>
      </Card>

      <Card variant="outlined" className="panel">
        <h2 className="panel__title">
          <Bi bn="সতর্কতা" />
        </h2>
        <p>
          <Bi bn="নিশ্চিত না হয়ে কোনো ওষুধ স্প্রে করবেন না।" />
        </p>
        <p className="fineprint">
          <Bi bn="ওষুধ লাগলে আগে কৃষি অফিসে জিজ্ঞেস করুন।" />
        </p>
      </Card>

      <div className="actions">
        <Button variant="filled" size="m" icon={ICONS.headset} onClick={onExpert}>
          {dual(lang, "এক্সপার্টের সাথে কথা বলুন")}
        </Button>
        <p className="fineprint actions__note">
          <Bi bn="এখনই, আপনার ছবি আর কথাগুলো দেখে" />
        </p>
        <Button variant="outlined" size="m" icon={ICONS.mic} onClick={onAsk}>
          {dual(lang, "আরও প্রশ্ন করুন")}
        </Button>
        <Button variant="outlined" size="m" icon={ICONS.camera} onClick={onRetake}>
          {dual(lang, "আরেকটা ছবি তুলুন")}
        </Button>
        <Button variant="text" size="m" icon={ICONS.phone} onClick={onHelp}>
          {dual(lang, "কৃষি অফিসে ফোন করুন (১৬১২৩ / ৩৩৩)")}
        </Button>
      </div>

      <Card variant="outlined" className="panel sponsor">
        <div className="sponsor__head">
          <span className="sponsor__badge">
            <Bi bn="স্পনসরড" inline />
          </span>
          <span className="sponsor__company">
            <Bi bn="নমুনা অ্যাগ্রো" inline />
          </span>
        </div>
        <p className="sponsor__product">
          <Bi bn="নমুনা ছত্রাকনাশক" />
        </p>
        <p className="fineprint">
          <Bi bn="এই জায়গায় স্পনসরের বিজ্ঞাপন দেখানো হয়। এটা বিজ্ঞাপন, উত্তর বদলায় না।" />
        </p>
        <Button variant="text" size="s" icon={ICONS.phone} onClick={onHelp}>
          {dual(lang, "কৃষি অফিসে জিজ্ঞেস করুন")}
        </Button>
      </Card>

      <p className="fineprint saved-note">
        <Bi bn="এই উত্তর আপনার ফোনে সেভ হয়েছে। ইন্টারনেট না থাকলেও দেখতে পাবেন।" />
      </p>
    </section>
  );
}
