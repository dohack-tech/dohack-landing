import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { useTranslation } from "react-i18next";

export default function AboutDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation("aboutDialog");
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* The backdrop, rendered as a fixed sibling to the panel container */}
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      {/* Full-screen scrollable container */}
      <div className="fixed inset-0 overflow-scroll flex items-start justify-center p-4">
        {/* Container to center the panel */}
        <div className="flex min-h-full items-center justify-center">
          <Dialog.Panel className="mx-auto border border-white w-full max-w-6xl bg-black">
            <div className="flex flex-row p-2 bg-white items-center justify-end">
              <button onClick={onClose}>
                <p className="text-black">X</p>
              </button>
            </div>
            <div className="p-7">
              <Dialog.Title className="font-highlight mb-4 text-xl">
                {t("Dohack team vision​")}
              </Dialog.Title>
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
            </div>
          </Dialog.Panel>
        </div>
      </div>
    </Dialog>
  );
}
