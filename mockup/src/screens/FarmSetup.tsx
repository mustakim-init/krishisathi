import { useState } from "react";
import { Button } from "material/react";
import { ICONS } from "../icons";
import { num } from "../format";
import {
  AREAS,
  CROP_STATUSES,
  DISTRICTS,
  FERTILIZER_OPTIONS,
  LAND_TYPES,
  PLANTED_DAYS,
  SEASONS,
  stageFor,
  type FarmProfile,
} from "../farm";
import { Bi, dual, tr, useLang } from "../i18n";

const STEPS = [
  {
    title: "জমিতে কি চাষ শুরু করেছেন?",
    hint: "এখন আপনার জমির যে অবস্থা, সেটা বেছে নিন।",
  },
  {
    title: "কোন মৌসুম ও কত দিনের ধান?",
    hint: "মৌসুম আর ধানের বয়স জানালে অ্যাপ ঠিক সময়ের কাজগুলো দেখাতে পারবে।",
  },
  {
    title: "আপনার জমি কেমন, সেচের ব্যবস্থা আছে কি?",
    hint: "জমি উঁচু না নিচু, আর সেচ দেওয়ার সুযোগ আছে কি না, জানান।",
  },
  {
    title: "জমিতে কী কী সার দিয়েছেন?",
    hint: "যা যা দিয়েছেন, সবগুলো বেছে নিন।",
  },
  {
    title: "আপনার নাম, জেলা ও জমির মাপ",
    hint: "না দিলেও চলবে। দিলে হোম স্ক্রিনে নাম আর জেলা দেখাবে।",
  },
] as const;

export default function FarmSetup({
  initial,
  onDone,
  onCancel,
}: {
  initial: FarmProfile;
  onDone: (profile: FarmProfile) => void;
  onCancel: () => void;
}) {
  const lang = useLang();
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState<FarmProfile>(initial);

  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  const update = (patch: Partial<FarmProfile>) => setDraft((current) => ({ ...current, ...patch }));
  const next = () => (last ? onDone(draft) : setIndex(index + 1));

  const toggleFertilizer = (item: string) => {
    if (item === "এখনো দিইনি") {
      update({ fertilizers: draft.fertilizers.includes(item) ? [] : [item] });
      return;
    }
    const withoutNone = draft.fertilizers.filter((f) => f !== "এখনো দিইনি");
    const nextList = withoutNone.includes(item)
      ? withoutNone.filter((f) => f !== item)
      : [...withoutNone, item];
    update({ fertilizers: nextList });
  };

  return (
    <section className="view view--setup">
      <header className="setup__top">
        <span className="setup__brand">
          <Bi bn="জমির তথ্য দিন" inline />
        </span>
        <span className="setup__top-right">
          <span className="setup__count">
            <Bi
              bn={`ধাপ ${num("bn", index + 1)} / ${num("bn", STEPS.length)}`}
              english={`Step ${index + 1} / ${STEPS.length}`}
              inline
            />
          </span>
          <button
            type="button"
            className="setup__close"
            aria-label={tr(lang, "বাতিল করুন")}
            onClick={onCancel}
            dangerouslySetInnerHTML={{ __html: ICONS.close }}
          />
        </span>
      </header>

      <div className="setup__dots" aria-hidden="true">
        {STEPS.map((item, dot) => (
          <span key={item.title} className={`setup__dot ${dot <= index ? "is-active" : ""}`} />
        ))}
      </div>

      <div className="setup__body">
        <div>
          <h1 className="setup__title">
            <Bi bn={step.title} />
          </h1>
          <p className="setup__hint">
            <Bi bn={step.hint} />
          </p>
        </div>

        {index === 0 && (
          <div className="choices choices--stack" role="group" aria-label={tr(lang, "জমির অবস্থা")}>
            {CROP_STATUSES.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`choice ${draft.status === item.value ? "is-selected" : ""}`}
                aria-pressed={draft.status === item.value}
                onClick={() => update({ status: item.value })}
              >
                <span>
                  <Bi bn={item.label} />
                </span>
                <span className="fineprint">
                  <Bi bn={item.sub} />
                </span>
              </button>
            ))}
          </div>
        )}

        {index === 1 && (
          <>
            <p className="step-label">
              <Bi bn="মৌসুম" />
            </p>
            <div className="choices" role="group" aria-label={tr(lang, "মৌসুম")}>
              {SEASONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`choice ${draft.season === item.value ? "is-selected" : ""}`}
                  aria-pressed={draft.season === item.value}
                  onClick={() => update({ season: item.value })}
                >
                  <Bi bn={item.label} inline />
                </button>
              ))}
            </div>

            {draft.status !== "preparing" && (
              <>
                <p className="step-label">
                  <Bi bn="চারা লাগানোর কত দিন হলো?" />
                </p>
                <div className="choices setup__days" role="group" aria-label={tr(lang, "চারা লাগানোর পর কত দিন")}>
                  {PLANTED_DAYS.map((days) => (
                    <button
                      key={days}
                      type="button"
                      className={`choice ${draft.plantedDays === days ? "is-selected" : ""}`}
                      aria-pressed={draft.plantedDays === days}
                      onClick={() => update({ plantedDays: days })}
                    >
                      <span>
                        <Bi bn={`${num("bn", days)} দিন`} english={`${days} days`} inline />
                      </span>
                      <span className="fineprint">
                        <Bi bn={stageFor(days).label} inline />
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {index === 2 && (
          <>
            <p className="step-label">
              <Bi bn="জমির ধরন" />
            </p>
            <div className="choices choices--stack" role="group" aria-label={tr(lang, "জমির ধরন")}>
              {LAND_TYPES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`choice ${draft.landType === item.value ? "is-selected" : ""}`}
                  aria-pressed={draft.landType === item.value}
                  onClick={() => update({ landType: item.value })}
                >
                  <span>
                    <Bi bn={item.label} />
                  </span>
                  <span className="fineprint">
                    <Bi bn={item.sub} />
                  </span>
                </button>
              ))}
            </div>

            <p className="step-label">
              <Bi bn="সেচের ব্যবস্থা আছে?" />
            </p>
            <div className="choices" role="group" aria-label={tr(lang, "সেচের ব্যবস্থা")}>
              <button
                type="button"
                className={`choice ${draft.hasIrrigation === true ? "is-selected" : ""}`}
                aria-pressed={draft.hasIrrigation === true}
                onClick={() => update({ hasIrrigation: true })}
              >
                <Bi bn="হ্যাঁ, আছে" inline />
              </button>
              <button
                type="button"
                className={`choice ${draft.hasIrrigation === false ? "is-selected" : ""}`}
                aria-pressed={draft.hasIrrigation === false}
                onClick={() => update({ hasIrrigation: false })}
              >
                <Bi bn="বৃষ্টির ওপর নির্ভর" inline />
              </button>
            </div>
          </>
        )}

        {index === 3 && (
          <div className="choices" role="group" aria-label={tr(lang, "সার দিয়েছেন")}>
            {FERTILIZER_OPTIONS.map((item) => {
              const selected = draft.fertilizers.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  className={`choice ${selected ? "is-selected" : ""}`}
                  aria-pressed={selected}
                  onClick={() => toggleFertilizer(item)}
                >
                  <Bi bn={item} inline />
                </button>
              );
            })}
          </div>
        )}

        {index === 4 && (
          <>
            <label className="setup__field">
              <span className="setup__field-label">
                <Bi bn="আপনার নাম" inline />
              </span>
              <input
                className="setup__input"
                type="text"
                value={draft.name}
                placeholder={tr(lang, "যেমন: রহিম মিয়া")}
                autoComplete="off"
                onChange={(event) => update({ name: event.target.value })}
              />
            </label>

            <p className="step-label">
              <Bi bn="জেলা" />
            </p>
            <div className="choices" role="group" aria-label={tr(lang, "জেলা")}>
              {DISTRICTS.map((district) => (
                <button
                  key={district}
                  type="button"
                  className={`choice ${draft.district === district ? "is-selected" : ""}`}
                  aria-pressed={draft.district === district}
                  onClick={() => update({ district })}
                >
                  <Bi bn={district} inline />
                </button>
              ))}
            </div>

            <p className="step-label">
              <Bi bn="জমির পরিমাণ (শতাংশ)" />
            </p>
            <div className="choices" role="group" aria-label={tr(lang, "জমির পরিমাণ")}>
              {AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  className={`choice ${draft.areaShotangsho === area ? "is-selected" : ""}`}
                  aria-pressed={draft.areaShotangsho === area}
                  onClick={() => update({ areaShotangsho: area })}
                >
                  <Bi
                    bn={`${num("bn", area)} শতাংশ`}
                    english={`${area} decimal`}
                    inline
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="actions">
        <Button variant="filled" size="l" onClick={next}>
          {dual(lang, last ? "তথ্য সেভ করুন" : "পরের ধাপ")}
        </Button>
        {index > 0 && (
          <Button variant="text" size="m" onClick={() => setIndex(index - 1)}>
            {dual(lang, "পেছনে যান")}
          </Button>
        )}
      </div>
    </section>
  );
}
