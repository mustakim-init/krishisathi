import { useState } from "react";
import { BottomSheet, Button, Checkbox, Progress } from "material/react";
import Card from "../components/Card";
import { ICONS } from "../icons";
import { PhoneHeader } from "../components/PhoneHeader";
import { fromBangla, num } from "../format";
import {
  hasFarm,
  landLabel,
  seasonLabel,
  stageFor,
  suggestionForProfile,
  suggestionPartsForProfile,
  tasksForProfile,
  type FarmProfile,
} from "../farm";
import Overlay from "../components/Overlay";
import {
  EXPENSE_CATEGORIES,
  newExpenseId,
  readExpenses,
  writeExpenses,
  type Expense,
} from "../expenses";
import { Bi, dual, en, tr, useLang } from "../i18n";

export default function Farm({
  profile,
  onSetup,
}: {
  profile: FarmProfile;
  onSetup: () => void;
}) {
  const lang = useLang();
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  const [ledger, setLedger] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>(readExpenses);
  const [category, setCategory] = useState<(typeof EXPENSE_CATEGORIES)[number]>(EXPENSE_CATEGORIES[0]);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const configured = hasFarm(profile);
  const days = profile.plantedDays;
  const stage =
    profile.status === "preparing"
      ? { label: "জমি তৈরি", percent: 5 }
      : days !== null
        ? stageFor(days)
        : null;

  const metaBn = [
    seasonLabel(profile.season),
    landLabel(profile.landType),
    profile.areaShotangsho !== null ? `${num("bn", profile.areaShotangsho)} শতাংশ` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const metaEn = [
    seasonLabel(profile.season) ? en(seasonLabel(profile.season)!) : null,
    landLabel(profile.landType) ? en(landLabel(profile.landType)!) : null,
    profile.areaShotangsho !== null ? `${profile.areaShotangsho} decimal` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const fieldNameBn = profile.district ? `${profile.district} জমি` : "আমার ধানের জমি";
  const fieldNameEn = profile.district
    ? `${en(profile.district)} field`
    : "My rice field";

  const tasks = configured ? tasksForProfile(profile) : [];
  const suggestion = configured ? suggestionForProfile(profile) : "";
  const suggestionEn = configured
    ? (({ land, next }) => `${en(land)} ${en(next)}`)(suggestionPartsForProfile(profile))
    : "";
  const finished = done.slice(0, tasks.length).filter(Boolean).length;
  const nextTask = tasks.find((_, index) => !done[index]);
  const totalCost = expenses.reduce((sum, item) => sum + item.amount, 0);

  const toggle = (index: number, checked: boolean) => {
    setDone((current) => current.map((value, i) => (i === index ? checked : value)));
  };

  const addExpense = () => {
    const value = Number(fromBangla(amount).replace(/\D/g, ""));
    if (!value || value <= 0) {
      setError("টাকার পরিমাণ লিখুন।");
      return;
    }
    const next = [{ id: newExpenseId(), category, amount: value }, ...expenses];
    setExpenses(next);
    writeExpenses(next);
    setAmount("");
    setError("");
  };

  const removeExpense = (id: string) => {
    const next = expenses.filter((item) => item.id !== id);
    setExpenses(next);
    writeExpenses(next);
  };

  const progressPercent = stage?.percent ?? 10;

  return (
    <section className="view">
      <PhoneHeader title="আমার জমি" />

      {!configured ? (
        <Card variant="filled" className="empty-farm">
          <div
            className="empty-farm__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.sprout }}
          />
          <h2 className="panel__title">
            <Bi bn="আগে আপনার জমির তথ্য দিন" />
          </h2>
          <p className="lede">
            <Bi bn="জমির তথ্য দিলে এখানে আপনার আজকের কাজ আর পরামর্শ দেখতে পাবেন।" />
          </p>
          <Button variant="filled" size="l" onClick={onSetup}>
            {dual(lang, "জমির তথ্য দিন")}
          </Button>
        </Card>
      ) : (
        <>
          <Card variant="filled" className="field">
            <div className="field__top">
              <div>
                <p className="field__name">
                  <Bi bn={fieldNameBn} english={fieldNameEn} />
                </p>
                <p className="field__meta">
                  <Bi bn={metaBn || "তথ্য দেওয়া আছে"} english={metaEn || en("তথ্য দেওয়া আছে")} />
                </p>
              </div>
              <span className="pill">
                <Bi bn={stage?.label ?? "চাষ চলছে"} inline />
              </span>
            </div>

            {profile.status !== "preparing" && (
              <div className="field__stage">
                <span>
                  <Bi bn="ধানের বয়স" inline />
                </span>
                <strong>
                  {days !== null ? (
                    <Bi bn={`${num("bn", days)} দিন`} english={`${days} days`} />
                  ) : (
                    <Bi bn="বলা হয়নি" />
                  )}
                </strong>
              </div>
            )}

            <Progress
              value={progressPercent}
              max={100}
              aria-label={
                lang === "bn"
                  ? `ফসলের অগ্রগতি ${num("bn", progressPercent)} শতাংশ`
                  : `Crop progress ${progressPercent} percent`
              }
            />

            <div className="field__scale" aria-hidden="true">
              <span>
                <Bi bn="জমি তৈরি" inline />
              </span>
              <span>
                <Bi bn="বৃদ্ধি" inline />
              </span>
              <span>
                <Bi bn="পাকা" inline />
              </span>
            </div>

            <Button variant="outlined" size="s" onClick={onSetup}>
              {dual(lang, "জমির তথ্য বদলান")}
            </Button>
          </Card>

          <Card variant="outlined" className="panel">
            <h2 className="panel__title">
              <Bi bn="আপনার জমির জন্য পরামর্শ" />
            </h2>
            <p className="fineprint">
              <Bi bn={suggestion} english={suggestionEn} />
            </p>
            {profile.fertilizers.length > 0 && (
              <p className="fineprint">
                <strong>
                  <Bi bn="যে সার দিয়েছেন:" inline />
                </strong>{" "}
                {profile.fertilizers.map((item) => tr(lang, item)).join(", ")}
              </p>
            )}
          </Card>

          <section className="block">
            <div className="today__head">
              <h2 className="block__title">
                <Bi bn="এখন কী করবেন" />
              </h2>
              <span className="fineprint">
                <Bi
                  bn={`${num("bn", tasks.length)}টার মধ্যে ${num("bn", finished)}টা শেষ`}
                  english={`${finished} of ${tasks.length} done`}
                  inline
                />
              </span>
            </div>

            <div className="task-list">
              {tasks.map((task, index) => (
                <label key={task} className={`task ${done[index] ? "is-done" : ""}`}>
                  <Checkbox
                    checked={Boolean(done[index])}
                    onChange={(event: Event) => {
                      const target = event.target as HTMLInputElement;
                      toggle(index, Boolean(target.checked));
                    }}
                  />
                  <span>
                    <Bi bn={task} />
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="block">
            <h2 className="block__title">
              <Bi bn="পরের কাজ" />
            </h2>
            {nextTask ? (
              <div className="reminder">
                <span className="reminder__title">
                  <Bi bn={nextTask} />
                </span>
                <span className="reminder__when">
                  <Bi bn="বাকি" inline />
                </span>
              </div>
            ) : (
              <p className="fineprint">
                <Bi bn="আজকের সব কাজ শেষ। জমির নতুন তথ্য দিলে পরের কাজ দেখতে পাবেন।" />
              </p>
            )}
          </section>

          <Card variant="outlined" className="panel">
            <h2 className="panel__title">
              <Bi bn="খরচের খাতা" />
            </h2>
            <p className="fineprint">
              {expenses.length > 0 ? (
                <Bi
                  bn={`মোট খরচ: ${num("bn", totalCost)} টাকা`}
                  english={`Total: ${totalCost} taka`}
                />
              ) : (
                <Bi bn="এখনো কোনো খরচ লেখা হয়নি" />
              )}
            </p>
            <Button variant="filled" size="m" icon={ICONS.plus} onClick={() => setLedger(true)}>
              {dual(lang, "খরচ লিখুন")}
            </Button>
          </Card>
        </>
      )}

      <Overlay>
        <BottomSheet
          open={ledger}
          headline={tr(lang, "খরচের খাতা")}
          onClose={() => setLedger(false)}
        >
          <div className="sheet-body">
            <form
              className="expense-form"
              onSubmit={(event) => {
                event.preventDefault();
                addExpense();
              }}
            >
              <p className="step-label">
                <Bi bn="কীসের খরচ?" />
              </p>
              <div className="choices" role="group" aria-label={tr(lang, "খরচের খাতা")}>
                {EXPENSE_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`choice ${category === item ? "is-selected" : ""}`}
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    <Bi bn={item} />
                  </button>
                ))}
              </div>

              <label className="setup__field">
                <span className="setup__field-label">
                  <Bi bn="কত টাকা?" inline />
                </span>
                <input
                  className="setup__input"
                  type="text"
                  inputMode="numeric"
                  value={amount}
                  placeholder={tr(lang, "যেমন: ৫০০")}
                  onChange={(event) => {
                    setAmount(event.target.value);
                    setError("");
                  }}
                />
              </label>

              {error && (
                <p className="login__error" role="alert">
                  <Bi bn={error} />
                </p>
              )}

              <Button variant="filled" size="m" type="button" icon={ICONS.plus} onClick={addExpense}>
                {dual(lang, "খাতায় লিখুন")}
              </Button>
            </form>

            <div className="ledger">
              {expenses.length === 0 ? (
                <p className="fineprint">
                  <Bi bn="খরচ লিখলে এখানে তালিকা দেখতে পাবেন।" />
                </p>
              ) : (
                <>
                  {expenses.map((item) => (
                    <div key={item.id} className="ledger__row">
                      <span>
                        <Bi bn={item.category} />
                      </span>
                      <span className="ledger__amount">
                        <Bi
                          bn={`${num("bn", item.amount)} টাকা`}
                          english={`${item.amount} taka`}
                          inline
                        />
                        <button
                          type="button"
                          className="ledger__delete"
                          aria-label={
                            lang === "bn"
                              ? `${item.category} খরচ মুছুন`
                              : `Remove ${en(item.category)} cost`
                          }
                          onClick={() => removeExpense(item.id)}
                          dangerouslySetInnerHTML={{ __html: ICONS.trash }}
                        />
                      </span>
                    </div>
                  ))}
                  <div className="ledger__row ledger__row--total">
                    <strong>
                      <Bi bn="মোট" inline />
                    </strong>
                    <strong>
                      <Bi
                        bn={`${num("bn", totalCost)} টাকা`}
                        english={`${totalCost} taka`}
                        inline
                      />
                    </strong>
                  </div>
                </>
              )}
            </div>

            <p className="fineprint">
              <Bi bn="খরচের হিসাব শুধু আপনার ফোনেই থাকে। কোথাও পাঠানো হয় না।" />
            </p>
          </div>
        </BottomSheet>
      </Overlay>
    </section>
  );
}
