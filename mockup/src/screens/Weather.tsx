import Card from "../components/Card";
import { PhoneHeader } from "../components/PhoneHeader";
import type { FarmProfile } from "../farm";
import { num } from "../format";
import { ICONS } from "../icons";
import { DEMO_WEATHER, nextSevenDays, type WeatherKind } from "../weather";
import { Bi, en, tr, useLang } from "../i18n";

const WEATHER_ICONS: Record<WeatherKind, string> = {
  sun: ICONS.sun,
  cloudSun: ICONS.cloudSun,
  cloud: ICONS.cloud,
  rain: ICONS.rain,
  storm: ICONS.storm,
};

export default function Weather({
  profile,
  onBack,
}: {
  profile: FarmProfile;
  onBack: () => void;
}) {
  const lang = useLang();
  const labels = nextSevenDays(lang);
  const { current, days } = DEMO_WEATHER;
  const placeBn = profile.district || "আপনার জেলা";
  const placeEn = profile.district ? en(profile.district) : "Your district";
  const weekHigh = Math.max(...days.map((day) => day.high));
  const weekLow = Math.min(...days.map((day) => day.low));
  const span = Math.max(weekHigh - weekLow, 1);
  const rainyDays = days.filter((day) => day.rain >= 40).length;
  const wettestIndex = days.reduce(
    (best, day, index) => (day.rain > days[best].rain ? index : best),
    0,
  );
  const wettest = labels[wettestIndex];

  return (
    <section className="view weather">
      <PhoneHeader title="আবহাওয়া" onBack={onBack} />
      <p className="lede">
        <Bi bn="আজ থেকে সামনের সাত দিনের ডেমো পূর্বাভাস।" />
      </p>

      <section
        className="weather-hero"
        aria-label={
          lang === "bn"
            ? `${placeBn}-এর আজকের ডেমো আবহাওয়া`
            : `Today's demo weather for ${placeEn}`
        }
      >
        <div className="weather-hero__top">
          <span className="weather-place">
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.pin }} />
            <Bi bn={placeBn} english={placeEn} inline />
          </span>
          <span className="weather-demo">
            <Bi bn="ডেমো পূর্বাভাস" inline />
          </span>
        </div>

        <div className="weather-now">
          <span
            className="weather-now__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: WEATHER_ICONS[current.icon] }}
          />
          <div className="weather-now__text">
            <p className="weather-now__temp">{num(lang, current.temp)}°</p>
            <p className="weather-now__cond">
              <Bi bn={current.condition} />
            </p>
            <p className="weather-now__range">
              <Bi
                bn={`সর্বোচ্চ ${num("bn", current.high)}° · সর্বনিম্ন ${num("bn", current.low)}°`}
                english={`High ${current.high}° · Low ${current.low}°`}
                inline
              />
            </p>
          </div>
          <span className="weather-now__date">{labels[0].date}</span>
        </div>

        <div className="weather-stats">
          <div className="weather-stat">
            <span className="weather-stat__label">
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.drop }} />
              <Bi bn="বৃষ্টি" inline />
            </span>
            <strong>{num(lang, current.rain)}%</strong>
          </div>
          <div className="weather-stat">
            <span className="weather-stat__label">
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.wind }} />
              <Bi bn="বাতাস" inline />
            </span>
            <strong>
              <Bi
                bn={`${num("bn", current.wind)} কিমি/ঘণ্টা`}
                english={`${current.wind} km/h`}
                inline
              />
            </strong>
          </div>
          <div className="weather-stat">
            <span className="weather-stat__label">
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.drop }} />
              <Bi bn="আর্দ্রতা" inline />
            </span>
            <strong>{num(lang, current.humidity)}%</strong>
          </div>
        </div>
      </section>

      <Card variant="filled" className="panel weather-summary">
        <div className="weather-summary__head">
          <h2 className="panel__title">
            <Bi bn="এই সপ্তাহে" />
          </h2>
          <span className="weather-mini-pill">{tr(lang, "ডেমো")}</span>
        </div>
        <p className="weather-summary__text">
          <Bi
            bn={`আজসহ সাত দিনের মধ্যে ${num("bn", rainyDays)} দিন বৃষ্টির সম্ভাবনা; সবচেয়ে বেশি ${wettest.fullLabel} (${num("bn", days[wettestIndex].rain)}%)।`}
            english={`Rain is likely on ${rainyDays} of the next seven days, most on ${en(wettest.fullLabel)} (${days[wettestIndex].rain}%).`}
          />
        </p>
        <div className="weather-summary__stats">
          <div>
            <span>
              <Bi bn="সর্বোচ্চ" inline />
            </span>
            <strong>{num(lang, weekHigh)}°</strong>
          </div>
          <div>
            <span>
              <Bi bn="সর্বনিম্ন" inline />
            </span>
            <strong>{num(lang, weekLow)}°</strong>
          </div>
          <div>
            <span>
              <Bi bn="বৃষ্টির দিন" inline />
            </span>
            <strong>
              <Bi bn={`${num("bn", rainyDays)} দিন`} english={`${rainyDays} days`} inline />
            </strong>
          </div>
        </div>
      </Card>

      <Card variant="filled" className="panel weather-week">
        <div className="weather-week__head">
          <h2 className="panel__title">
            <Bi bn="৭ দিনের পূর্বাভাস" />
          </h2>
          <span className="weather-week__hint">
            <Bi bn="সর্বোচ্চ / সর্বনিম্ন" inline />
          </span>
        </div>
        <ul className="weather-days">
          {days.map((day, index) => {
            const label = labels[index];
            const rawLeft = ((day.low - weekLow) / span) * 100;
            const width = Math.max(((day.high - day.low) / span) * 100, 14);
            const left = Math.min(rawLeft, 100 - width);

            return (
              <li className="weather-day" key={label.date}>
                <div className="weather-day__when">
                  <strong>{label.label}</strong>
                  <span>{label.date}</span>
                </div>
                <span
                  className="weather-day__icon"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: WEATHER_ICONS[day.icon] }}
                />
                <div className="weather-day__main">
                  <div className="weather-day__line">
                    <span>
                      <Bi bn={day.condition} />
                    </span>
                    <span className="weather-day__rain">
                      <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.drop }} />
                      {num(lang, day.rain)}%
                    </span>
                  </div>
                  <div className="weather-day__bar" aria-hidden="true">
                    <span style={{ left: `${left}%`, width: `${width}%` }} />
                  </div>
                </div>
                <div className="weather-day__temps">
                  <strong>{num(lang, day.high)}°</strong>
                  <span>{num(lang, day.low)}°</span>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card variant="outlined" className="panel weather-note">
        <p className="panel__strong">
          <Bi bn="এটি ডেমো পূর্বাভাস।" />
        </p>
        <p className="fineprint">
          <Bi bn="আসল আবহাওয়া সেবা এখনো যুক্ত হয়নি। জরুরি সিদ্ধান্তের আগে স্থানীয় পূর্বাভাস ও কৃষি অফিসের পরামর্শ নিন।" />
        </p>
      </Card>
    </section>
  );
}
