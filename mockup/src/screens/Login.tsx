import { useState } from "react";
import { Button } from "material/react";
import Card from "../components/Card";
import { ICONS } from "../icons";
import { fromBangla, num } from "../format";
import type { Auth } from "../auth";
import { Bi, dual, tr, useLang } from "../i18n";

const DEMO_OTP = "1234";

export default function Login({
  onDone,
  onSkip,
}: {
  onDone: (auth: Auth) => void;
  onSkip: () => void;
}) {
  const lang = useLang();
  const [stage, setStage] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  const digits = fromBangla(phone).replace(/\D/g, "");
  const code = fromBangla(otp).replace(/\D/g, "").slice(0, 4);

  /* Demo only: whatever is typed (even nothing) moves on to the code step. */
  const sendCode = () => {
    setError("");
    setResent(false);
    setStage("otp");
  };

  const verify = () => {
    if (code !== DEMO_OTP) {
      setError("কোডটা মেলেনি। ডেমো কোড ১২৩৪ লিখুন।");
      return;
    }
    setError("");
    onDone({ method: "phone", phone: digits });
  };

  return (
    <section className="view view--login">
      <div className="login__body">
        <div className="login__brand">
          <div
            className="login__logo"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.sprout }}
          />
          <h1 className="login__title">
            <Bi bn="কৃষিসাথী" />
          </h1>
          <p className="login__tagline">
            <Bi
              bn={
                stage === "phone"
                  ? "অ্যাপে ঢুকুন"
                  : "পাসওয়ার্ড লাগবে না, শুধু একটা কোড"
              }
            />
          </p>
        </div>

        {stage === "phone" ? (
          <Card variant="filled" className="panel login__card">
            <label className="setup__field">
              <span className="setup__field-label">
                <Bi bn="মোবাইল নম্বর" />
              </span>
              <span className="login__phone">
                <span className="login__prefix">+{num(lang, "88")}</span>
                <input
                  className="setup__input login__phone-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={phone}
                  placeholder={lang === "bn" ? "০১৭০০০০০০০০" : "01700000000"}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setError("");
                  }}
                />
              </span>
            </label>

            <Button variant="filled" size="l" onClick={sendCode}>
              {dual(lang, "কোড পাঠান")}
            </Button>

            <div className="login__or" aria-hidden="true">
              <span>
                <Bi bn="অথবা" inline />
              </span>
            </div>

            <Button
              variant="outlined"
              size="l"
              icon={ICONS.mail}
              onClick={() => onDone({ method: "google", email: "demo.farmer@gmail.com" })}
            >
              {dual(lang, "জিমেইল দিয়ে ঢুকুন")}
            </Button>

            <p className="login__demo">
              <Bi bn="এটা ডেমো। আসল এসএমএস বা জিমেইল যুক্ত নেই।" />
            </p>
          </Card>
        ) : (
          <Card variant="filled" className="panel login__card">
            <h2 className="panel__title">
              <Bi bn="কোডটা লিখুন" />
            </h2>
            <p className="fineprint">
              <Bi
                bn={
                  digits
                    ? `+৮৮ ${num("bn", digits.replace(/^0/, ""))} নম্বরে একটা কোড পাঠানো হয়েছে।`
                    : "আপনার নম্বরে একটা কোড পাঠানো হয়েছে (ডেমো)।"
                }
                english={
                  digits
                    ? `A code was sent to +88 ${digits.replace(/^0/, "")}.`
                    : "A code was sent to your number (demo)."
                }
              />
            </p>

            <div className="login__demo-code">
              <Bi bn="ডেমো কোড:" inline /> <strong>{num(lang, "1234")}</strong>
            </div>

            <label className="setup__field">
              <span className="setup__field-label">
                <Bi bn="৪ অঙ্কের কোড" />
              </span>
              <input
                className="setup__input login__otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={4}
                value={otp}
                placeholder={num(lang, "1234")}
                onChange={(event) => {
                  setOtp(event.target.value);
                  setError("");
                }}
              />
            </label>

            {resent && (
              <p className="fineprint">
                <Bi bn="আবার কোড পাঠানো হয়েছে (ডেমো)।" />
              </p>
            )}

            {error && (
              <p className="login__error" role="alert">
                <Bi bn={error} />
              </p>
            )}

            <Button variant="filled" size="l" onClick={verify}>
              {dual(lang, "নিশ্চিত করুন")}
            </Button>

            <div className="login__row">
              <button
                type="button"
                className="login__link"
                onClick={() => {
                  setOtp("");
                  setError("");
                  setResent(true);
                }}
              >
                <Bi bn="আবার কোড পাঠান" />
              </button>
              <button
                type="button"
                className="login__link"
                onClick={() => {
                  setStage("phone");
                  setOtp("");
                  setError("");
                }}
              >
                <Bi bn="নম্বর বদলান" />
              </button>
            </div>
          </Card>
        )}

        <button type="button" className="login__skip" onClick={onSkip}>
          {tr(lang, "লগইন না করেই চালিয়ে যান")}
        </button>
      </div>
    </section>
  );
}
