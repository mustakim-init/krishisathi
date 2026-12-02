import { useEffect, useRef, useState } from "react";
import { BottomSheet } from "material/react";
import { LeafIllustration } from "../components/LeafIllustration";
import Overlay from "../components/Overlay";
import { ICONS } from "../icons";
import { CASE_HANDOFF, EXPERT_SCRIPT, type Expert } from "../data/experts";
import { PHOTO_SAMPLES, type PhotoVariant } from "../data/demo";
import { Bi, tr, useLang } from "../i18n";

type Message = {
  id: number;
  role: "expert" | "farmer";
  text: string;
  photo?: PhotoVariant;
};

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export default function ExpertChat({ expert, onBack }: { expert: Expert; onBack: () => void }) {
  const lang = useLang();
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(true);
  const [draft, setDraft] = useState("");
  const [sheet, setSheet] = useState(false);
  const [photoSent, setPhotoSent] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const run = useRef(0);
  const nextId = useRef(2);

  useEffect(() => {
    alive.current = true;
    const timer = window.setTimeout(() => {
      if (!alive.current) return;
      setTyping(false);
      setMessages([{ id: 1, role: "expert", text: EXPERT_SCRIPT.intro }]);
    }, 950);
    return () => {
      alive.current = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing, sheet]);

  const reply = async (photo: boolean) => {
    const token = ++run.current;
    setTyping(true);
    await wait(800);
    if (!alive.current || token !== run.current) return;
    setTyping(false);
    const text = photo
      ? EXPERT_SCRIPT.photoReply
      : photoSent
        ? EXPERT_SCRIPT.closing
        : EXPERT_SCRIPT.askPhoto;
    setMessages((current) => [...current, { id: nextId.current++, role: "expert", text }]);
  };

  const sendText = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setDraft("");
    setMessages((current) => [...current, { id: nextId.current++, role: "farmer", text }]);
    void reply(false);
  };

  const sendPhoto = (variant: PhotoVariant) => {
    if (typing) return;
    setSheet(false);
    setPhotoSent(true);
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "farmer", text: "পাতার ছবি", photo: variant },
    ]);
    void reply(true);
  };

  return (
    <section className="view view--talk view--expert-chat">
      <header className="talk__top">
        <button
          type="button"
          className="talk__menu"
          aria-label={tr(lang, "ফিরে যান")}
          onClick={onBack}
          dangerouslySetInnerHTML={{ __html: ICONS.back }}
        />
        <div className="talk__titles">
          <h1 className="talk__title">
            <Bi bn="এক্সপার্ট চ্যাট" />
          </h1>
          <p className="talk__sub">
            <Bi bn={expert.name} /> · <Bi bn={expert.topic} />
          </p>
        </div>
      </header>

      <div className="chat" aria-live="polite">
        <section className="case-card" aria-label={tr(lang, CASE_HANDOFF.title)}>
          <h2 className="case-card__title">
            <Bi bn={CASE_HANDOFF.title} />
          </h2>
          <dl className="case-card__list">
            {CASE_HANDOFF.lines.map((line) => (
              <div key={line.label} className="case-card__row">
                <dt>
                  <Bi bn={line.label} inline />
                </dt>
                <dd>
                  <Bi bn={line.value} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="case-card__note">
            <Bi bn={CASE_HANDOFF.note} />
          </p>
        </section>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`bubble bubble--${message.role === "expert" ? "ai" : "farmer"}${
              message.photo ? " bubble--photo" : ""
            }`}
          >
            {message.photo ? (
              <span className="bubble__photo">
                <LeafIllustration variant={message.photo} />
                <span className="bubble__photo-tag">
                  <Bi bn="আঁকা নমুনা ছবি" />
                </span>
              </span>
            ) : (
              <Bi bn={message.text} />
            )}
          </div>
        ))}

        {typing && (
          <div className="bubble bubble--ai">
            <Bi bn="উত্তর তৈরি হচ্ছে..." />
          </div>
        )}

        <div ref={endRef} />
      </div>

      <div className="talk__dock">
        <form className="composer" onSubmit={sendText}>
          <div className="composer__field">
            <button
              type="button"
              className="composer__camera"
              aria-label={tr(lang, "পাতার ছবি তুলুন")}
              onClick={() => setSheet(true)}
              disabled={typing}
              dangerouslySetInnerHTML={{ __html: ICONS.camera }}
            />
            <input
              className="composer__input"
              type="text"
              value={draft}
              placeholder={tr(lang, "এক্সপার্টকে লিখুন...")}
              aria-label={tr(lang, "এক্সপার্টকে লিখুন")}
              enterKeyHint="send"
              onChange={(event) => setDraft(event.target.value)}
            />
          </div>

          <button
            type="submit"
            className="composer__action composer__action--send"
            aria-label={tr(lang, "পাঠান")}
            disabled={!draft.trim()}
          >
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS.send }} />
          </button>
        </form>
      </div>

      <Overlay>
        <BottomSheet
          open={sheet}
          headline={tr(lang, "পাতার ছবি তুলুন")}
          onClose={() => setSheet(false)}
        >
          <div className="sheet-body">
            <p className="fineprint">
              <Bi bn="এখানে ক্যামেরা খুলবে না। নিচের নমুনা ছবির একটা বেছে নিন।" />
            </p>
            <div className="samples" role="group" aria-label={tr(lang, "একটা নমুনা ছবি বেছে নিন")}>
              {PHOTO_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  className="sample"
                  onClick={() => sendPhoto(sample.id)}
                >
                  <LeafIllustration variant={sample.id} />
                  <span>
                    <Bi bn={sample.label} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </BottomSheet>
      </Overlay>
    </section>
  );
}
