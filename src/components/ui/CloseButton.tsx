import { XMarkIcon } from "@heroicons/react/24/outline";
import { useAutoModal } from "./AutoModal/context";

export const CloseButton = () => {
  const { hide } = useAutoModal();

  return (
    <button
      type="button"
      onClick={hide}
      aria-label="Fechar"
      className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
    >
      <XMarkIcon className="size-5" />
    </button>
  );
};
