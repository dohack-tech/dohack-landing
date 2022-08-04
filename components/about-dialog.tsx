import { useTranslation } from "react-i18next";
import WindowDialog from "./window-dialog";

export default function AboutDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation("aboutDialog");
  return (
    <WindowDialog
      title={t("Dohack team vision​")}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="space-y-4 mb-4">
        <p>{t(`paragraph1`)}</p>
        <p>
          {t(`paragraph2`)}{" "}
          <span className="font-bold italic">{t(`ending2`)}</span>
        </p>
        <p>
          {t(`paragraph3`)}{" "}
          <span className="font-bold italic">{t(`ending3`)}</span>
        </p>
        <p>
          {t(`paragraph4`)}{" "}
          <span className="font-bold italic">{t(`ending4`)}</span>
        </p>
        <p>
          {t(`paragraph5`)}{" "}
          <span className="font-bold italic">{t(`ending5`)}</span>
        </p>
        <p>{t(`paragraph6`)}</p>
      </div>
      <button
        className="inline-block font-highlight text-highlight text-sm uppercase
                  origin-top-left transition-transform hover:scale-110
                  after:text-[18px] after:content-['_X'] after:align-middle"
        onClick={onClose}
      >
        {t("Thank you for reading 🤘​")}
      </button>
    </WindowDialog>
  );
}
