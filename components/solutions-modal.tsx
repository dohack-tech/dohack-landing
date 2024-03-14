import React, { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function SolutionsModal({ isOpen, onClose, children }: Props) {
  return (
    <Transition appear show={isOpen}>
      <Dialog open={isOpen} onClose={onClose} className="relative z-50">
        <Transition.Child
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
          {/* Full-screen scrollable container */}
          <div className="fixed inset-0 items-start justify-center px-4">
            <div className="flex h-screen items-center justify-center">
              <Dialog.Panel className="mx-auto w-full max-w-7xl">
                {children}
              </Dialog.Panel>
            </div>
          </div>
        </Transition.Child>
      </Dialog>
    </Transition>
  );
}
