import { useState } from "react";
import { Button } from "material/react";
import { ICONS } from "../icons";
import { dual, tr, useLang, type Lang } from "../i18n";
import { num } from "../format";

const TOTAL = 4;

const STEPS = [
  {
    icon: "mic",
    title: "মুখে বলুন, উত্তর শুনুন",
    text: "মাইকের বাটন চেপে ধানের কী সমস্যা, বলুন। অ্যাপ দু-একটা ছোট প্রশ্ন করে সহজ ভাষায় উত্তর বলে দেবে।",
  },
  {
    icon: "camera",
    title: "পাতার ছবি তুলুন",
    text: "পাতায় দাগ বা পোকা দেখলে কাছ থেকে একটা ছবি তুলুন। ছবি দেখে অ্যাপ আরও দুটো প্রশ্ন করবে।",
  },
  {
    icon: "book",
    title: "সবকিছু এক জায়গায়",
    text: "চাষের নিয়ম, আজকের কাজ, খরচের খাতা আর দরকারি ফোন নম্বর। ইন্টারনেট না থাকলেও এগুলো দেখতে পাবেন।",
  },
] as const;

export default function Onboarding({
  onFinish,
  onLangChange,
}: {
  onFinish: () => void;
  onLangChange: (lang: Lang) => void;
}) {
  const lang = useLang();
  const [step, setStep] = useState(0);
  const last = step === TOTAL - 1;

  const next = () => {
    if (last) onFinish();
    else setStep(step + 1);
  };

  return (
    <section className="view view--onboard">
      <header className="onboard__top">
        <span className="onboard__brand">{tr(lang, "কৃষিসাথী")}</span>
        <span className="onboard__count">
          {tr(lang, "ধাপ")} {num(lang, step + 1)} / {num(lang, TOTAL)}
        </span>
      </header>

      <div className="onboard__dots" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, dot) => (
          <span key={dot} className={`onboard__dot${dot <= step ? " is-active" : ""}`} />
        ))}
      </div>

      <div className="onboard__body">
        {step === 0 ? (
          <>
            <div
              className="onboard__art"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: ICONS.globe }}
            />
            <h1 className="onboard__title">
              <span lang="bn">ভাষা বেছে নিন</span>
              <span className="onboard__title-en" lang="en">
                Choose your language
              </span>
            </h1>
            <p className="onboard__text">{tr(lang, "অ্যাপের সব লেখা এই ভাষায় দেখাবে।")}</p>

            <div className="lang-pick" role="group" aria-label={tr(lang, "ভাষা বেছে নিন")}>
              <button
                type="button"
                className={`lang-card${lang === "bn" ? " is-selected" : ""}`}
                aria-pressed={lang === "bn"}
                onClick={() => onLangChange("bn")}
              >
                <span className="lang-card__badge" aria-hidden="true">
                  অ
                </span>
                <span className="lang-card__name">বাংলা</span>
                <span className="lang-card__check" aria-hidden="true">
                  {lang === "bn" && <span dangerouslySetInnerHTML={{ __html: ICONS.check }} />}
                </span>
              </button>

              <button
                type="button"
                className={`lang-card${lang === "en" ? " is-selected" : ""}`}
                aria-pressed={lang === "en"}
                onClick={() => onLangChange("en")}
              >
                <span className="lang-card__badge" aria-hidden="true">
                  A
                </span>
                <span className="lang-card__name">English</span>
                <span className="lang-card__check" aria-hidden="true">
                  {lang === "en" && <span dangerouslySetInnerHTML={{ __html: ICONS.check }} />}
                </span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div
              className="onboard__art"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: ICONS[STEPS[step - 1].icon] }}
            />
            <h1 className="onboard__title">{tr(lang, STEPS[step - 1].title)}</h1>
            <p className="onboard__text">{tr(lang, STEPS[step - 1].text)}</p>
          </>
        )}
      </div>

      <div className="onboard__actions">
        <Button variant="filled" size="l" onClick={next}>
          {dual(lang, last ? "শুরু করুন" : "পরের ধাপ")}
        </Button>
        {step > 0 && (
          <Button variant="text" size="m" onClick={() => setStep(step - 1)}>
            {dual(lang, "পেছনে")}
          </Button>
        )}
      </div>
    </section>
  );
}
