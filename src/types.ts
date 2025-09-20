// 별도로 폴더로 분리하진 않았습니다.

export interface FormData {
  name: string;
  email: string;
  experience: string;
  githubUrl: string;
}

export interface ModalContextValue {
  openModal: () => Promise<FormData | null>;
}

export interface ModalProviderProps {
  children: React.ReactNode;
}

export interface ModalState {
  isOpen: boolean;
  resolve: ((value: FormData | null) => void) | null;
}

export interface FormModalProps {
  onClose: (result: FormData | null) => void;
}
