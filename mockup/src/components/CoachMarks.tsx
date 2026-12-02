import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "material/react";
import { num } from "../format";
import { Bi, dual, tr, useLang } from "../i18n";

type Step = {
  target: string;
  title: string;
  body: string;
  side: "above" | "below";
};

const STEPS: Step[] = [
  {
    target: "[data-coach='mic']",
    title: "এখানে চাপ দিয়ে কথা বলুন",
    body: "বড় মাইক বাটনে চাপ দিলেই কথা বলা শুরু হবে। এটাই সবচেয়ে সহজ উপায়।",
    side: "below",
  },
  {
    target: "[data-coach='weather']",
    title: "এখানে ৭ দিনের আবহাওয়া",
    body: "পরের সাত দিনের বৃষ্টি আর তাপমাত্রা দেখতে এখানে চাপুন।",
    side: "below",
  },
  {
    target: "[data-coach='tabs']",
    title: "নিচের বাটন দিয়ে এক স্ক্রিন থেকে আরেক স্ক্রিনে যান",
    body: "হোম, এক্সপার্ট, আমার জমি আর সাহায্য। যখন খুশি যেকোনোটায় যেতে পারবেন।",
    side: "above",
  },
];

type Box = { top: number; left: number; width: number; height: number };

export default function CoachMarks({ onDone }: { onDone: () => void }) {
  const lang = useLang();
  const [index, setIndex] = useState(0);
  const [spot, setSpot] = useState<Box | null>(null);
  const [bubble, setBubble] = useState({ top: 0, left: 0 });

  const rootRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const step = STEPS[index];

  useEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      const target = document.querySelector<HTMLElement>(step.target);
      if (!root || !target) {
        setSpot(null);
        return;
      }
      const targetRect = target.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      setSpot({
        top: targetRect.top - rootRect.top - 8,
        left: targetRect.left - rootRect.left - 8,
        width: targetRect.width + 16,
        height: targetRect.height + 16,
      });
    };

    measure();
    const frame = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [step.target]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const node = bubbleRef.current;
    if (!root || !node || !spot) return;

    const bounds = root.getBoundingClientRect();
    const height = node.offsetHeight;
    const width = node.offsetWidth;
    const below = spot.top + spot.height + 12;
    const above = spot.top - height - 12;
    const lowest = Math.max(12, bounds.height - height - 12);

    const order = step.side === "above" ? [above, below] : [below, above];
    const fitting = order.find((value) => value >= 12 && value <= lowest);
    const top = fitting ?? Math.min(Math.max(12, order[0]), lowest);

    const centered = spot.left + spot.width / 2 - width / 2;
    const left = Math.min(Math.max(12, centered), Math.max(12, bounds.width - width - 12));

    setBubble({ top, left });
  }, [spot, step.side, index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  const last = index === STEPS.length - 1;

  return (
    <div
      className="coach"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={tr(lang, "অ্যাপ ঘুরে দেখুন")}
    >
      {spot && (
        <div
          className="coach__spot"
          style={{ top: spot.top, left: spot.left, width: spot.width, height: spot.height }}
        />
      )}

      <div className="coach__bubble" ref={bubbleRef} style={{ top: bubble.top, left: bubble.left }}>
        <p className="coach__count">
          <Bi
            bn={`ধাপ ${num("bn", index + 1)} / ${num("bn", STEPS.length)}`}
            english={`Step ${index + 1} / ${STEPS.length}`}
            inline
          />
        </p>
        <p className="coach__title">
          <Bi bn={step.title} />
        </p>
        <p className="coach__body">
          <Bi bn={step.body} />
        </p>
        <div className="coach__actions">
          <Button variant="text" size="s" onClick={onDone}>
            {dual(lang, "বাদ দিন")}
          </Button>
          <Button variant="filled" size="s" onClick={() => (last ? onDone() : setIndex(index + 1))}>
            {dual(lang, last ? "বুঝেছি" : "পরের ধাপ")}
          </Button>
        </div>
      </div>
    </div>
  );
}
