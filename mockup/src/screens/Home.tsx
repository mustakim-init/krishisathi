import { Button, Fab } from "material/react";
import Card from "../components/Card";
import { ICONS } from "../icons";
import type { Screen } from "../nav";
import { hasFarm, stageFor, tasksForProfile, type FarmProfile } from "../farm";
import { num } from "../format";
import { Bi, dual, en, tr, useLang } from "../i18n";
import { DEMO_WEATHER } from "../weather";

const TILES = [
  {
    screen: "farm",
    icon: ICONS.sprout,
    title: "আমার জমি",
    sub: "কাজ আর খরচের হিসাব",
    tone: "tile--tint",
  },
  {
    screen: "guides",
    icon: ICONS.book,
    title: "চাষের নিয়ম",
    sub: "নেট ছাড়াও পড়া যায়",
    tone: "tile--surface",
  },
  {
    screen: "saved",
    icon: ICONS.diary,
    title: "সেভ করা চ্যাট",
    sub: "ফোনেই জমা থাকে",
    tone: "tile--surface",
  },
] as const satisfies ReadonlyArray<{
  screen: Screen;
  icon: string;
  title: string;
  sub: string;
  tone: string;
}>;

/* What the stage means in plain words, for the sentence on the home card. */
const STAGE_NOW: Record<string, string> = {
  "রোপণ": "রোপণের সময়",
  "বৃদ্ধি": "বাড়ন্ত অবস্থা",
  "ফুল আসা": "ফুল আসার সময়",
  "পাকা": "পাকার সময়",
  "কাটা": "কাটার সময়",
};

export default function Home({
  profile,
  onGo,
  onSetup,
}: {
  profile: FarmProfile;
  onGo: (screen: Screen) => void;
  onSetup: () => void;
}) {
  const lang = useLang();
  const configured = hasFarm(profile);
  const days = profile.plantedDays;
  const stage =
    profile.status === "preparing"
      ? { label: "জমি তৈরি", percent: 5 }
      : days !== null
        ? stageFor(days)
        : null;
  const previewTasks = configured ? tasksForProfile(profile).slice(0, 2) : [];

  const profileMetaBn = profile.district
    ? [
        profile.district,
        profile.areaShotangsho !== null &&
          `${num("bn", profile.areaShotangsho)} শতাংশ`,
      ]
        .filter(Boolean)
        .join(" · ")
    : "জমির তথ্য দিন";

  const profileMetaEn = profile.district
    ? [
        en(profile.district),
        profile.areaShotangsho !== null && `${profile.areaShotangsho} decimal`,
      ]
        .filter(Boolean)
        .join(" · ")
    : "Add farm details";
  const todaySub =
    configured && stage
      ? profile.status === "preparing"
        ? "এখন জমি তৈরির সময়"
        : days !== null
          ? `ধানের বয়স ${num(lang, days)} দিন · এখন ${STAGE_NOW[stage.label] ?? stage.label}`
          : `এখন ${STAGE_NOW[stage.label] ?? stage.label}`
      : "জমির তথ্য দিলে আজকের কাজ দেখতে পাবেন";

  const todaySubEn =
    configured && stage
      ? profile.status === "preparing"
        ? "You are preparing the field"
        : days !== null
          ? `Your rice is ${days} days old · ${en(stage.label).toLowerCase()} stage`
          : `Rice is at the ${en(stage.label).toLowerCase()} stage`
      : "Add farm details to see today's tasks";

  return (
    <section className="view">
      <header className="home__topbar">
        <button
          type="button"
          className="home__profile"
          data-coach="profile"
          onClick={() => onGo("profile")}
        >
          <span className="home__avatar" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.person }} />
          <span className="home__who">
            <span className="home__name">
              <Bi bn={profile.name.trim() || "আমার প্রোফাইল"} />
            </span>
            <span className="home__meta">
              <Bi bn={profileMetaBn} english={profileMetaEn} />
            </span>
          </span>
        </button>
        <div className="home__top-actions">
          <div className="home__weather" aria-label={tr(lang, "আজকের আবহাওয়া ৩২ ডিগ্রি রোদ")}>
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.sun }} />
            <span>{num(lang, DEMO_WEATHER.current.temp)}°</span>
          </div>
          <button
            type="button"
            className="home__icon-btn"
            aria-label={tr(lang, "সেটিংস")}
            onClick={() => onGo("settings")}
            dangerouslySetInnerHTML={{ __html: ICONS.gear }}
          />
        </div>
      </header>

      <Card variant="filled" className="hero-ask">
        <div className="hero-ask__mic" data-coach="mic">
          <span className="hero-ask__ring" aria-hidden="true" />
          <Fab
            variant="primary"
            size="large"
            icon={ICONS.mic}
            ariaLabel={tr(lang, "কথা বলুন")}
            onClick={() => onGo("talk")}
          />
        </div>
        <h2 className="hero-ask__title">
          <Bi bn="ধানের কী সমস্যা, বলুন" />
        </h2>
        <p className="hero-ask__hint">
          <Bi bn="মুখে বলুন, লিখুন বা ছবি তুলুন" />
        </p>
        <Button variant="filled" size="m" onClick={() => onGo("talk")}>
          {dual(lang, "আপনার সমস্যা বলুন")}
        </Button>
      </Card>

      <div className="tile-grid">
        {TILES.map((tile) => (
          <button
            key={tile.screen}
            type="button"
            className={`tile ${tile.tone}`}
            onClick={() => onGo(tile.screen)}
          >
            <span
              className="tile__icon"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: tile.icon }}
            />
            <span className="tile__title">
              <Bi bn={tile.title} inline />
            </span>
            <span className="tile__sub">
              <Bi bn={tile.sub} inline />
            </span>
          </button>
        ))}

        <button
          type="button"
          className="tile tile--weather"
          data-coach="weather"
          onClick={() => onGo("weather")}
        >
          <span
            className="tile__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.cloudSun }}
          />
          <span className="tile__now">{num(lang, DEMO_WEATHER.current.temp)}°</span>
          <span className="tile__title">
            <Bi bn="৭ দিনের আবহাওয়া" inline />
          </span>
          <span className="tile__sub">
            <Bi
              bn={
                profile.district
                  ? `${profile.district} · পূর্বাভাস`
                  : "নমুনা পূর্বাভাস"
              }
              english={
                profile.district
                  ? `${en(profile.district)} · Forecast`
                  : "Sample forecast"
              }
              inline
            />
          </span>
        </button>
      </div>

      <Card variant="filled" className="today">
        <div className="today__head">
          <div>
            <p className="today__title">
              <Bi bn="আজকের কাজ" />
            </p>
            <p className="today__sub">
              <Bi bn={todaySub} english={todaySubEn} />
            </p>
          </div>
          {stage && <span className="pill">{tr(lang, stage.label)}</span>}
        </div>

        {configured ? (
          <ul className="tick-list">
            {previewTasks.map((task) => (
              <li key={task}>
                <span className="tick-list__dot" aria-hidden="true" />
                <Bi bn={task} />
              </li>
            ))}
          </ul>
        ) : (
          <Button variant="outlined" size="m" onClick={onSetup}>
            {dual(lang, "জমির তথ্য দিন")}
          </Button>
        )}
      </Card>
    </section>
  );
}
