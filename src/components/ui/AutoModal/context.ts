import { createContext, useContext } from "react";

export interface AutoModalContextValue<Data = unknown> {
  data?: Data;
  hide: () => void;
}

export const AutoModalContext = createContext<AutoModalContextValue | null>(
  null,
);

export const useAutoModal = <Data>() => {
  const context = useContext(AutoModalContext);

  if (!context) {
    throw new Error("useAutoModal deve ser usado dentro de um AutoModal.");
  }

  return context as AutoModalContextValue<Data>;
};
