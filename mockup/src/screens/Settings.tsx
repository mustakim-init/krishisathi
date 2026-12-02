import { useState } from "react";
import { Button } from "material/react";
import Card from "../components/Card";
import { PhoneHeader } from "../components/PhoneHeader";
import { hasFarm, landLabel, seasonLabel, type FarmProfile } from "../farm";
import { num } from "../format";
import { Bi, dual, en, tr, useLang, type Lang } from "../i18n";
import {
  readVibrate,
  readVoiceSpeed,
  writeVibrate,
  writeVoiceSpeed,
  type TextSize,
  type VoiceSpeed,
} from "../settings";

const TEXT_OPTIONS: { value: TextSize; label: string }[] = [
  { value: "normal", label: "সাধারণ" },
  { value: "large", label: "বড়" },
  { value: "larger", label: "আরও বড়" },
];

const SPEED_OPTIONS: { value: VoiceSpeed; label: string; sub: string }[] = [
  { value: "normal", label: "স্বাভাবিক", sub: "সাধারণ কথার মতো" },
  { value: "slow", label: "ধীরে", sub: "আস্তে আস্তে শোনাবে" },
];

export default function Settings({
  profile,
  onBack,
  textSize,
  onChangeTextSize,
  lang,
  onChangeLang,
  onSetup,
}: {
  profile: FarmProfile;
  onBack: () => void;
  textSize: TextSize;
  onChangeTextSize: (value: TextSize) => void;
  lang: Lang;
  onChangeLang: (value: Lang) => void;
  onSetup: () => void;
}) {
  const activeLang = useLang();
  const [speed, setSpeed] = useState<VoiceSpeed>(readVoiceSpeed);
  const [buzzOn, setBuzzOn] = useState(readVibrate);

  const pickSpeed = (value: VoiceSpeed) => {
    writeVoiceSpeed(value);
    setSpeed(value);
  };

  const pickBuzz = (on: boolean) => {
    writeVibrate(on);
    setBuzzOn(on);
  };

  const currentText = TEXT_OPTIONS.find((option) => option.value === textSize)?.label ?? "সাধারণ";

  return (
    <section className="view">
      <PhoneHeader title="সেটিংস" onBack={onBack} />

      <p className="lede">
        <Bi bn="নিজের সুবিধা মতো লেখার সাইজ আর শোনার গতি ঠিক করে নিন।" />
      </p>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="ভাষা" />
        </h2>
        <p>
          <Bi bn="অ্যাপের সব লেখা এই ভাষায় দেখাবে।" />
        </p>
        <div className="lang-pick" role="group" aria-label={tr(lang, "ভাষা")}>
          <button
            type="button"
            className={`lang-card${lang === "bn" ? " is-selected" : ""}`}
            aria-pressed={lang === "bn"}
            onClick={() => onChangeLang("bn")}
          >
            <span className="lang-card__badge" aria-hidden="true">
              অ
            </span>
            <span className="lang-card__name">বাংলা</span>
            <span className="lang-card__check" aria-hidden="true">
              {lang === "bn" && "✓"}
            </span>
          </button>
          <button
            type="button"
            className={`lang-card${lang === "en" ? " is-selected" : ""}`}
            aria-pressed={lang === "en"}
            onClick={() => onChangeLang("en")}
          >
            <span className="lang-card__badge" aria-hidden="true">
              A
            </span>
            <span className="lang-card__name">English</span>
            <span className="lang-card__check" aria-hidden="true">
              {lang === "en" && "✓"}
            </span>
          </button>
        </div>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="আমার জমি" />
        </h2>
        <p>
          <Bi bn="এই তথ্যগুলো আপনার ফোনেই সেভ থাকে।" />
        </p>
        <dl className="reasons">
          <div className="reasons__row">
            <dt>
              <Bi bn="নাম" inline />
            </dt>
            <dd>{profile.name.trim() || tr(activeLang, "দেওয়া হয়নি")}</dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="জেলা" inline />
            </dt>
            <dd>{profile.district ? tr(activeLang, profile.district) : tr(activeLang, "দেওয়া হয়নি")}</dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="অবস্থা" inline />
            </dt>
            <dd>
              {profile.status === "preparing"
                ? tr(activeLang, "জমি তৈরি করছি")
                : profile.status === "planted"
                  ? tr(activeLang, "চারা লাগিয়েছি")
                  : tr(activeLang, "দেওয়া হয়নি")}
            </dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="মৌসুম" inline />
            </dt>
            <dd>
              {seasonLabel(profile.season)
                ? tr(activeLang, seasonLabel(profile.season)!)
                : tr(activeLang, "দেওয়া হয়নি")}
            </dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="জমির ধরন" inline />
            </dt>
            <dd>
              {landLabel(profile.landType)
                ? tr(activeLang, landLabel(profile.landType)!)
                : tr(activeLang, "দেওয়া হয়নি")}
            </dd>
          </div>
          <div className="reasons__row">
            <dt>
              <Bi bn="জমির পরিমাণ" inline />
            </dt>
            <dd>
              {profile.areaShotangsho !== null
                ? `${num(activeLang, profile.areaShotangsho)} ${tr(activeLang, "শতাংশ")}`
                : tr(activeLang, "দেওয়া হয়নি")}
            </dd>
          </div>
        </dl>
        <Button variant="filled" size="m" onClick={onSetup}>
          {dual(lang, hasFarm(profile) ? "তথ্য বদলান" : "তথ্য দিন")}
        </Button>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="লেখার সাইজ" />
        </h2>
        <p>
          <Bi bn="বড় করলে অ্যাপের সব লেখা বড় দেখাবে।" />
        </p>
        <div className="options" role="group" aria-label={tr(lang, "লেখার সাইজ")}>
          {TEXT_OPTIONS.map((option) => {
            const selected = textSize === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={`option ${selected ? "is-selected" : ""}`}
                aria-pressed={selected}
                onClick={() => onChangeTextSize(option.value)}
              >
                <span
                  className={`option__sample option__sample--${option.value}`}
                  aria-hidden="true"
                >
                  ক
                </span>
                <span className="option__label">
                  <Bi bn={option.label} inline />
                </span>
              </button>
            );
          })}
        </div>
        <p className="fineprint">
          <Bi
            bn={`এখন লেখার সাইজ: ${currentText}।`}
            english={`Text is now ${en(currentText)} size.`}
          />
        </p>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="শোনার গতি" />
        </h2>
        <p>
          <Bi bn="উত্তর কত ধীরে শোনানো হবে।" />
        </p>
        <div className="options" role="group" aria-label={tr(lang, "শোনার গতি")}>
          {SPEED_OPTIONS.map((option) => {
            const selected = speed === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={`option ${selected ? "is-selected" : ""}`}
                aria-pressed={selected}
                onClick={() => pickSpeed(option.value)}
              >
                <span className="option__label">
                  <Bi bn={option.label} inline />
                  <span className="option__sub">
                    <Bi bn={option.sub} inline />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="মাইক ভাইব্রেশন" />
        </h2>
        <p>
          <Bi bn="কথা বলা শুরু বা শেষ হলে ফোন হালকা কাঁপবে।" />
        </p>
        <div className="options" role="group" aria-label={tr(lang, "মাইক ভাইব্রেশন")}>
          <button
            type="button"
            className={`option ${buzzOn ? "is-selected" : ""}`}
            aria-pressed={buzzOn}
            onClick={() => pickBuzz(true)}
          >
            <span className="option__label">
              <Bi bn="চালু" inline />
            </span>
          </button>
          <button
            type="button"
            className={`option ${!buzzOn ? "is-selected" : ""}`}
            aria-pressed={!buzzOn}
            onClick={() => pickBuzz(false)}
          >
            <span className="option__label">
              <Bi bn="বন্ধ" inline />
            </span>
          </button>
        </div>
      </Card>
    </section>
  );
}
