import { createContext, useContext, useState } from "react";
import type {
  ModalContextValue,
  ModalProviderProps,
  ModalState,
  FormData,
} from "../types";

export const ModalContext = createContext<ModalContextValue | null>(null);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};

export const useModalState = () => {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    resolve: null,
  });

  const openModal = (): Promise<FormData | null> => {
    return new Promise((resolve: (value: FormData | null) => void) => {
      setModalState({
        isOpen: true,
        resolve,
      });
    });
  };

  const closeModal = (result: FormData | null = null) => {
    if (modalState.resolve) {
      modalState.resolve(result);
    }
    setModalState({ isOpen: false, resolve: null });
  };

  return {
    modalState,
    openModal,
    closeModal,
  };
};
