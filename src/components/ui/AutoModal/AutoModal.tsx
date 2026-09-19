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
          <div className="fixed inset-0 flex min-h-full items-end justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
            <DialogPanel className="w-full max-w-md overflow-hidden rounded-3xl bg-surface shadow-overlay">
              {children}
            </DialogPanel>
          </div>
        </Dialog>
      </AutoModalContext.Provider>
    );
  },
);
