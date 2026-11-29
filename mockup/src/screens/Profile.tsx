import { Button } from "material/react";
import Card from "../components/Card";
import { PhoneHeader } from "../components/PhoneHeader";
import { ICONS } from "../icons";
import { num } from "../format";
import {
  hasFarm,
  landLabel,
  seasonLabel,
  stageFor,
  type FarmProfile,
} from "../farm";
import type { Auth } from "../auth";
import { Bi, dual, en, tr, useLang } from "../i18n";

export default function Profile({
  profile,
  auth,
  onBack,
  onSetup,
  onLogin,
  onLogout,
  onSaved,
  onSettings,
  onHelp,
}: {
  profile: FarmProfile;
  auth: Auth | null;
  onBack: () => void;
  onSetup: () => void;
  onLogin: () => void;
  onLogout: () => void;
  onSaved: () => void;
  onSettings: () => void;
  onHelp: () => void;
}) {
  const lang = useLang();
  const configured = hasFarm(profile);
  const stage =
    profile.status === "preparing"
      ? "জমি তৈরি"
      : profile.plantedDays !== null
        ? stageFor(profile.plantedDays).label
        : null;

  const accountLineBn = auth
    ? auth.method === "phone"
      ? `মোবাইল +৮৮ ${num("bn", auth.phone.replace(/^0/, ""))}`
      : auth.email
    : "লগইন করা নেই";
  const accountLineEn = auth
    ? auth.method === "phone"
      ? `Mobile +88 ${auth.phone.replace(/^0/, "")}`
      : auth.email
    : "Not signed in";

  const irrigationBn =
    profile.hasIrrigation === true
      ? "আছে"
      : profile.hasIrrigation === false
        ? "বৃষ্টির ওপর নির্ভর"
        : "দেওয়া হয়নি";
  const irrigationEn =
    profile.hasIrrigation === true
      ? "Yes"
      : profile.hasIrrigation === false
        ? "Rain-fed"
        : "Not given";

  return (
    <section className="view">
      <PhoneHeader title="প্রোফাইল" onBack={onBack} />

      <Card variant="filled" className="profile-hero">
        <span
          className="profile-hero__avatar"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ICONS.person }}
        />
        <div className="profile-hero__text">
          <h2 className="profile-hero__name">
            <Bi bn={profile.name.trim() || "আপনার নাম"} />
          </h2>
          <p className="profile-hero__meta">
            <Bi
              bn={`${profile.district || "জেলা দেওয়া হয়নি"}${
                profile.areaShotangsho !== null
                  ? ` · ${num("bn", profile.areaShotangsho)} শতাংশ`
                  : ""
              }`}
              english={`${profile.district ? en(profile.district) : "District not added"}${
                profile.areaShotangsho !== null
                  ? ` · ${profile.areaShotangsho} shotangsho`
                  : ""
              }`}
            />
          </p>
          {stage && (
            <span className="pill">
              <Bi bn={stage} inline />
            </span>
          )}
        </div>
        <Button variant="outlined" size="s" onClick={onSetup}>
          {dual(lang, "বদলান")}
        </Button>
      </Card>

      <Card variant="outlined" className="panel">
        <div className="contact__head">
          <div>
            <h2 className="panel__title">
              <Bi bn="অ্যাকাউন্ট" />
            </h2>
            <p className="contact__line">
              <Bi bn={accountLineBn} english={accountLineEn} />
            </p>
            <p className="fineprint">
              <Bi
                bn={
                  auth
                    ? "এই লগইন দিয়েই আপনার তথ্য এক জায়গায় থাকবে।"
                    : "মোবাইল নম্বর বা জিমেইল দিয়ে ঢুকলে আপনার তথ্য একসাথে থাকে।"
                }
              />
            </p>
          </div>
          <span
            className="profile-badge"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.person }}
          />
        </div>
        {auth ? (
          <Button variant="outlined" size="m" icon={ICONS.logout} onClick={onLogout}>
            {dual(lang, "লগআউট")}
          </Button>
        ) : (
          <Button variant="filled" size="m" onClick={onLogin}>
            {dual(lang, "লগইন করুন")}
          </Button>
        )}
      </Card>

      <Card variant="filled" className="panel">
        <h2 className="panel__title">
          <Bi bn="জমির তথ্য" />
        </h2>
        {configured ? (
          <dl className="reasons">
            <div className="reasons__row">
              <dt>
                <Bi bn="জমির পরিমাণ" inline />
              </dt>
              <dd>
                {profile.areaShotangsho !== null ? (
                  <Bi
                    bn={`${num("bn", profile.areaShotangsho)} শতাংশ`}
                    english={`${profile.areaShotangsho} shotangsho`}
                    inline
                  />
                ) : (
                  <Bi bn="দেওয়া হয়নি" />
                )}
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="মৌসুম" inline />
              </dt>
              <dd>
                {seasonLabel(profile.season) ? (
                  <Bi bn={seasonLabel(profile.season)!} />
                ) : (
                  <Bi bn="দেওয়া হয়নি" />
                )}
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="অবস্থা" inline />
              </dt>
              <dd>
                {profile.status === "preparing" ? (
                  <Bi bn="জমি তৈরি করছি" />
                ) : profile.status === "planted" ? (
                  <Bi bn="চারা লাগিয়েছি" />
                ) : (
                  <Bi bn="দেওয়া হয়নি" />
                )}
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="গাছের বয়স" inline />
              </dt>
              <dd>
                {profile.plantedDays !== null ? (
                  <Bi
                    bn={`${num("bn", profile.plantedDays)} দিন`}
                    english={`${profile.plantedDays} days`}
                    inline
                  />
                ) : (
                  <Bi bn="দেওয়া হয়নি" />
                )}
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="জমির ধরন" inline />
              </dt>
              <dd>
                {landLabel(profile.landType) ? (
                  <Bi bn={landLabel(profile.landType)!} />
                ) : (
                  <Bi bn="দেওয়া হয়নি" />
                )}
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="সেচ" inline />
              </dt>
              <dd>
                <Bi bn={irrigationBn} english={irrigationEn} />
              </dd>
            </div>
            <div className="reasons__row">
              <dt>
                <Bi bn="দেওয়া সার" inline />
              </dt>
              <dd>
                {profile.fertilizers.length > 0
                  ? profile.fertilizers.map((item) => tr(lang, item)).join(", ")
                  : tr(lang, "দেওয়া হয়নি")}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="fineprint">
            <Bi bn="জমির তথ্য দিলে এখানে মৌসুম, জমির মাপ ও সার দেখাবে।" />
          </p>
        )}
        <Button variant="filled" size="m" onClick={onSetup}>
          {dual(lang, configured ? "জমির তথ্য বদলান" : "জমির তথ্য দিন")}
        </Button>
      </Card>

      <Card variant="outlined" className="panel panel--links">
        <button type="button" className="link-row" onClick={onSaved}>
          <span
            className="link-row__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.diary }}
          />
          <span className="link-row__label">
            <Bi bn="সংরক্ষিত তথ্য" inline />
          </span>
          <span
            className="link-row__chevron"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.chevron }}
          />
        </button>
        <button type="button" className="link-row" onClick={onSettings}>
          <span
            className="link-row__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.gear }}
          />
          <span className="link-row__label">
            <Bi bn="সেটিংস" inline />
          </span>
          <span
            className="link-row__chevron"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.chevron }}
          />
        </button>
        <button type="button" className="link-row" onClick={onHelp}>
          <span
            className="link-row__icon"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.help }}
          />
          <span className="link-row__label">
            <Bi bn="সাহায্য ও জরুরি নম্বর" inline />
          </span>
          <span
            className="link-row__chevron"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: ICONS.chevron }}
          />
        </button>
      </Card>
    </section>
  );
}
