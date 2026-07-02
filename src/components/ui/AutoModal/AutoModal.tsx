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
          <div className="fixed inset-0 bg-app-text/45 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-5">
            <DialogPanel className="w-full max-w-md rounded-2xl bg-surface p-7 shadow-preview">
              {children}
            </DialogPanel>
          </div>
        </Dialog>
      </AutoModalContext.Provider>
    );
  },
);
