import { useEffect, useRef, useState } from "react";
import { Button } from "material/react";
import { ICONS } from "../icons";
import { Bi, dual, useLang } from "../i18n";

export function PhoneHeader({ title, onBack }: { title: string; onBack?: () => void }) {
  const lang = useLang();
  const bar = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  /* Only the back button stays put; the title below scrolls with the page. */
  useEffect(() => {
    const scroller = bar.current?.closest(".view");
    if (!scroller) return;
    const onScroll = () => setStuck(scroller.scrollTop > 8);
    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={`view__bar${stuck ? " is-stuck" : ""}`} ref={bar}>
        {onBack && (
          <Button
            variant="text"
            size="m"
            icon={ICONS.back}
            onClick={onBack}
            aria-label={dual(lang, "ফিরে যান")}
          >
            {stuck ? null : dual(lang, "ফিরে যান")}
          </Button>
        )}
      </div>
      <h1 className="view__title">
        <Bi bn={title} />
      </h1>
    </>
  );
}
