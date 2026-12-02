import { Button } from "material/react";
import Card from "../components/Card";
import { PhoneHeader } from "../components/PhoneHeader";
import { ICONS } from "../icons";
import { formatDay, num } from "../format";
import { readConversations } from "../conversations";
import type { FarmProfile } from "../farm";
import { Bi, dual, en, tr, useLang } from "../i18n";

export default function Saved({
  profile,
  onBack,
  onOpen,
  onTalk,
  onProfile,
}: {
  profile: FarmProfile;
  onBack: () => void;
  onOpen: (id: string) => void;
  onTalk: () => void;
  onProfile: () => void;
}) {
  const lang = useLang();
  const conversations = readConversations();

  const farmLineBn = profile.district
    ? [
        profile.district,
        profile.areaShotangsho !== null ? `${num("bn", profile.areaShotangsho)} শতাংশ` : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "জমির তথ্য এখনো দেওয়া হয়নি";

  const farmLineEn = profile.district
    ? [
        en(profile.district),
        profile.areaShotangsho !== null ? `${profile.areaShotangsho} decimal` : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "Farm details not added yet";

  return (
    <section className="view">
      <PhoneHeader title="সেভ করা চ্যাট" onBack={onBack} />

      <p className="lede">
        <Bi bn="আপনার চ্যাট আর পাওয়া পরামর্শ এই ফোনেই থাকে।" />
      </p>

      <Card variant="filled" className="panel">
        <div className="today__head">
          <div>
            <h2 className="panel__title">
              <Bi bn="আমার জমি" />
            </h2>
            <p className="fineprint">
              <Bi bn={farmLineBn} english={farmLineEn} />
            </p>
          </div>
          <Button variant="outlined" size="s" onClick={onProfile}>
            {dual(lang, "প্রোফাইল")}
          </Button>
        </div>
      </Card>

      <div className="saved-head">
        <h2 className="block__title">
          <Bi bn="সেভ করা চ্যাট" />
        </h2>
        <span className="fineprint">
          <Bi
            bn={`${num("bn", conversations.length)}টা`}
            english={`${conversations.length} saved`}
            inline
          />
        </span>
      </div>

      {conversations.length === 0 ? (
        <Card variant="outlined" className="empty-farm">
          <p className="lede">
            <Bi bn="এখনো কোনো চ্যাট সেভ হয়নি।" />
          </p>
          <Button variant="filled" size="m" icon={ICONS.mic} onClick={onTalk}>
            {dual(lang, "কথা বলুন")}
          </Button>
        </Card>
      ) : (
        <div className="saved-list">
          {conversations.map((item) => {
            const last = [...item.messages].reverse().find((message) => message.role === "ai");
            return (
              <button
                key={item.id}
                type="button"
                className="saved-item"
                onClick={() => onOpen(item.id)}
              >
                <span className="saved-item__top">
                  <span className="saved-item__title">
                    <Bi bn={item.title} />
                  </span>
                  <span className="saved-item__date">{formatDay(item.updatedAt, lang)}</span>
                </span>
                <span className="saved-item__snippet">
                  <Bi bn={last?.text ?? "এখনো উত্তর পাওয়া যায়নি"} />
                </span>
                <span className="saved-item__meta">
                  {tr(lang, item.demo ? "নমুনা" : "আপনার চ্যাট")} ·{" "}
                  <Bi
                    bn={`${num("bn", item.messages.length)}টা মেসেজ`}
                    english={`${item.messages.length} messages`}
                    inline
                  />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
