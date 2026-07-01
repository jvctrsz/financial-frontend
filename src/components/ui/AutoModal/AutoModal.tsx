import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import {
  forwardRef,
  type ReactNode,
  useImperativeHandle,
  useState,
} from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { AutoModalContext } from "./context";

export interface AutoModalRef<Data = unknown> {
  show: (data?: Data) => void;
  hide: () => void;
}

export interface AutoModalProps {
  children: ReactNode;
  title: string;
}

export const AutoModal = forwardRef<AutoModalRef, AutoModalProps>(
  ({ children, title }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState<unknown>();

    const hide = () => setIsOpen(false);

    useImperativeHandle(ref, () => ({
      show: (modalData) => {
        setData(modalData);
        setIsOpen(true);
      },
      hide,
    }));

    return (
      <AutoModalContext.Provider value={{ data, hide }}>
        <Dialog open={isOpen} onClose={hide} className="relative z-50">
          <div className="fixed inset-0 bg-app-text/45 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-5">
            <DialogPanel className="w-full max-w-md rounded-2xl bg-surface p-7 shadow-preview">
              <div className="mb-5 flex items-center justify-between gap-4">
                <DialogTitle className="text-lg font-bold text-app-text">
                  {title}
                </DialogTitle>
                <button
                  type="button"
                  onClick={hide}
                  aria-label="Fechar modal"
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
                >
                  <XMarkIcon className="size-5" />
                </button>
              </div>
              {children}
            </DialogPanel>
          </div>
        </Dialog>
      </AutoModalContext.Provider>
    );
  },
);
