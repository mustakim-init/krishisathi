import { useState } from "react";
import { BottomSheet, Button } from "material/react";
import { ICONS } from "../icons";
import Overlay from "../components/Overlay";
import {
  CONSULT_FEE,
  EXPERTS,
  EXPERT_BANNER,
  PAYMENT,
  WHO_PAYS,
  type ExpertId,
} from "../data/experts";
import { Bi, dual, tr, useLang } from "../i18n";

export type ConsultMode = "chat" | "call";

export default function Expert({
  onAskAi,
  onStart,
}: {
  onAskAi: () => void;
  onStart: (id: ExpertId, mode: ConsultMode) => void;
}) {
  const lang = useLang();
  const [picked, setPicked] = useState<{ id: ExpertId; mode: ConsultMode } | null>(null);
  const [paying, setPaying] = useState(false);

  const close = () => {
    setPicked(null);
    setPaying(false);
  };

  const begin = () => {
    if (!picked) return;
    onStart(picked.id, picked.mode);
  };

  return (
    <section className="view view--expert">
      <header className="expert__top">
        <h1 className="expert__title">
          <Bi bn="এক্সপার্ট" />
        </h1>
        <p className="expert__sub">
          <Bi bn="কৃষি বিশেষজ্ঞের সাথে সরাসরি কথা বলুন।" />
        </p>
        <Button variant="text" size="s" icon={ICONS.sparkle} onClick={onAskAi}>
          {dual(lang, "AI-কে জিজ্ঞেস করুন")}
        </Button>
      </header>

      <div className="expert-note" role="note">
        <span
          className="expert-note__icon"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ICONS.info }}
        />
        <p>
          <Bi bn={EXPERT_BANNER} />
        </p>
      </div>

      <div className="expert-list">
        {EXPERTS.map((expert) => (
          <article key={expert.id} className={`expert-card${expert.online ? "" : " is-busy"}`}>
            <div className="expert-card__head">
              <span
                className="expert-card__avatar"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: ICONS.person }}
              />
              <div className="expert-card__who">
                <h2 className="expert-card__name">
                  <Bi bn={expert.name} />
                </h2>
                <p className="expert-card__topic">
                  <Bi bn={expert.topic} />
                </p>
              </div>
              <span className={`expert-card__status${expert.online ? " is-online" : ""}`}>
                <Bi bn={expert.status} inline />
              </span>
            </div>

            <p className="expert-card__fee">
              <Bi bn={CONSULT_FEE} inline />
            </p>

            <div className="expert-card__actions">
              <Button
                variant="filled"
                size="m"
                icon={ICONS.chat}
                disabled={!expert.online}
                onClick={() => setPicked({ id: expert.id, mode: "chat" })}
              >
                {dual(lang, "চ্যাট করুন")}
              </Button>
              <Button
                variant="outlined"
                size="m"
                icon={ICONS.phone}
                disabled={!expert.online}
                onClick={() => setPicked({ id: expert.id, mode: "call" })}
              >
                {dual(lang, "অডিও কল")}
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Overlay>
        <BottomSheet
          open={Boolean(picked) && !paying}
          headline={tr(lang, WHO_PAYS.title)}
          onClose={close}
        >
          <div className="sheet-body">
            <div className="payer">
              <Button variant="filled" size="m" onClick={begin}>
                {dual(lang, WHO_PAYS.sponsor)}
              </Button>
              <p className="fineprint">
                <Bi bn={WHO_PAYS.sponsorNote} />
              </p>
            </div>
            <div className="payer">
              <Button variant="outlined" size="m" icon={ICONS.wallet} onClick={() => setPaying(true)}>
                {dual(lang, WHO_PAYS.self)}
              </Button>
              <p className="fineprint">
                <Bi bn={WHO_PAYS.selfNote} />
              </p>
            </div>
          </div>
        </BottomSheet>

        <BottomSheet
          open={paying}
          headline={tr(lang, PAYMENT.title)}
          onClose={() => setPaying(false)}
        >
          <div className="sheet-body">
            <p>
              <Bi bn={PAYMENT.text} />
            </p>
            <div className="pay-card" aria-hidden="true">
              <span
                className="pay-card__icon"
                dangerouslySetInnerHTML={{ __html: ICONS.wallet }}
              />
              <span className="pay-card__label">
                <Bi bn="মোবাইল ব্যাংক" />
              </span>
            </div>
            <div className="sheet-action">
              <Button variant="filled" size="m" icon={ICONS.check} onClick={begin}>
                {dual(lang, PAYMENT.action)}
              </Button>
            </div>
            <p className="fineprint">
              <Bi bn={PAYMENT.note} />
            </p>
          </div>
        </BottomSheet>
      </Overlay>
    </section>
  );
}
