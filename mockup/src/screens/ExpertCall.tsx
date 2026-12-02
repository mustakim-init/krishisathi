import { useEffect, useState } from "react";
import { Button } from "material/react";
import { ICONS } from "../icons";
import type { Expert } from "../data/experts";
import { num } from "../format";
import { Bi, dual, tr, useLang } from "../i18n";

export default function ExpertCall({ expert, onEnd }: { expert: Expert; onEnd: () => void }) {
  const lang = useLang();
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");

  return (
    <section className="view view--call">
      <header className="call__top">
        <button
          type="button"
          className="talk__menu"
          aria-label={tr(lang, "ফিরে যান")}
          onClick={onEnd}
          dangerouslySetInnerHTML={{ __html: ICONS.back }}
        />
      </header>

      <div className="call__body">
        <span
          className="call__avatar"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ICONS.person }}
        />
        <h1 className="call__title">
          <Bi bn="অডিও কল" />
        </h1>
        <p className="call__name">
          <Bi bn={expert.name} /> · <Bi bn={expert.topic} />
        </p>
        <p className="call__status">
          <span className="call__dot" aria-hidden="true" />
          <Bi bn="কল হচ্ছে..." />
        </p>
        <p className="call__timer">
          {num(lang, minutes)}:{num(lang, rest)}
        </p>
        <p className="fineprint call__note">
          <Bi bn="এখানে আসল কল হয় না।" />
        </p>
      </div>

      <div className="call__actions">
        <Button
          variant={muted ? "filled" : "outlined"}
          size="m"
          icon={muted ? ICONS.micOff : ICONS.mic}
          onClick={() => setMuted((value) => !value)}
        >
          {dual(lang, muted ? "আনমিউট" : "মিউট")}
        </Button>
        <Button variant="filled" size="m" icon={ICONS.phoneOff} onClick={onEnd}>
          {dual(lang, "কল শেষ করুন")}
        </Button>
      </div>
    </section>
  );
}
