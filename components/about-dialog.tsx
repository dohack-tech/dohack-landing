import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { useTranslation } from "react-i18next";

export default function AboutDialog() {
  let [isOpen, setIsOpen] = useState(true);
  const { t } = useTranslation("aboutDialog");
  return (
    <Dialog
      open={isOpen}
      onClose={() => setIsOpen(false)}
      className="relative z-50"
    >
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="flex min-h-full items-center justify-center">
          <Dialog.Panel className="border border-white w-full max-w-6xl bg-black">
            <div className="flex flex-row p-2 bg-white items-center justify-end">
              <button onClick={() => setIsOpen(false)}>
                <p className="text-black">X</p>
              </button>
            </div>
            <div className="p-7">
              <Dialog.Title className="font-highlight mb-4">
                {t("Dohack team vision​")}
              </Dialog.Title>
              <div className="space-y-4">
                <p>{t(`paragraph1`)}</p>
                <p>{t(`paragraph2`)}</p>
                <p>{t(`paragraph3`)}</p>
                <p>{t(`paragraph4`)}</p>
                <p>{t(`paragraph5`)}</p>
                <p>{t(`paragraph6`)}</p>
                <p>{t(`paragraph7`)}</p>
              </div>
              <button onClick={() => setIsOpen(false)}>
                {t("Thank you for reading 🤘​")}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </div>
    </Dialog>
  );
}
