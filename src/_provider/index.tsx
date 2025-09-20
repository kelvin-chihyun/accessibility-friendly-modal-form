import React from "react";
import { ModalProvider } from "./ModalProvider";

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  return <ModalProvider>{children}</ModalProvider>;
};
