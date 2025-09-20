import React from "react";
import FormModal from "../components/FormModal";
import { ModalContext, useModalState } from "../contexts/ModalContext";
import type { ModalProviderProps } from "../types";

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const { modalState, openModal, closeModal } = useModalState();

  return (
    <ModalContext.Provider value={{ openModal }}>
      {children}
      {modalState.isOpen && <FormModal onClose={closeModal} />}
    </ModalContext.Provider>
  );
};
