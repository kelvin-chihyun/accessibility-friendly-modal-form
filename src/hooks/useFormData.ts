import { useState, useCallback } from "react";
import type { FormData } from "../types";

const initialFormData: FormData = {
  name: "",
  email: "",
  experience: "",
  githubUrl: "",
};

export const useFormData = (
  clearFieldError?: (field: keyof FormData) => void,
  errors?: Partial<FormData>
) => {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const handleInputChange = useCallback(
    (field: keyof FormData) =>
      (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
      ) => {
        setFormData((prev) => ({
          ...prev,
          [field]: e.target.value,
        }));

        if (clearFieldError && errors?.[field]) {
          clearFieldError(field);
        }
      },
    [clearFieldError, errors]
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  return {
    formData,
    handleInputChange,
    resetForm,
  };
};
