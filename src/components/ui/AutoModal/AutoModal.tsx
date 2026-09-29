import { Dialog, DialogPanel } from "@headlessui/react";
import {
  forwardRef,
  type ReactNode,
  useImperativeHandle,
  useState,
} from "react";
import { AutoModalContext } from "./context";

export interface AutoModalRef<Data = unknown> {
  show: (data?: Data) => void;
  hide: () => void;
}

export interface AutoModalProps {
  children: ReactNode;
}

export const AutoModal = forwardRef<AutoModalRef, AutoModalProps>(
  ({ children }, ref) => {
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
          <div
            data-testid="modal-backdrop"
            className="fixed inset-0 bg-app-text/45"
          />
          <div className="fixed inset-0 flex h-[100dvh] min-h-0 items-end justify-center overflow-y-auto overscroll-contain p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:min-h-full sm:items-center sm:p-6">
            <DialogPanel className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-3xl bg-surface shadow-overlay sm:max-h-[calc(100dvh-3rem)]">
              {children}
            </DialogPanel>
          </div>
        </Dialog>
      </AutoModalContext.Provider>
    );
  },
);
