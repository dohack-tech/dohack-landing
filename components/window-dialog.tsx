import { Dialog } from "@headlessui/react";

export default function WindowDialog({
  children,
  title,
  isOpen,
  onClose,
}: {
  children: React.ReactNode;
  title?: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* The backdrop, rendered as a fixed sibling to the panel container */}
      <div className="fixed inset-0 bg-white/30" aria-hidden="true" />
      {/* Full-screen scrollable container */}
      <div className="fixed inset-0 overflow-scroll flex items-start justify-center p-4">
        {/* Container to center the panel */}
        <div className="flex min-h-full items-center justify-center">
          <Dialog.Panel className="mx-auto border border-black w-full max-w-6xl bg-black">
            <div className="flex flex-row p-2 bg-black items-center justify-end">
              <button onClick={onClose}>
                <p className="text-black">X</p>
              </button>
            </div>
            <div className="p-7">
              {title && (
                <Dialog.Title className="font-highlight mb-4 text-xl">
                  {title}
                </Dialog.Title>
              )}
              {children}
            </div>
          </Dialog.Panel>
        </div>
      </div>
    </Dialog>
  );
}
