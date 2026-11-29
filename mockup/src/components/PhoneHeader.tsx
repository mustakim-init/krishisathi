import { Button } from "material/react";
import { ICONS } from "../icons";
import { Bi, dual, useLang } from "../i18n";

export function PhoneHeader({ title, onBack }: { title: string; onBack?: () => void }) {
  const lang = useLang();

  return (
    <header className="view__header">
      {onBack && (
        <Button
          variant="text"
          size="m"
          icon={ICONS.back}
          onClick={onBack}
          aria-label={dual(lang, "ফিরে যান")}
        >
          {dual(lang, "ফিরে যান")}
        </Button>
      )}
      <h1 className="view__title">
        <Bi bn={title} />
      </h1>
    </header>
  );
}
