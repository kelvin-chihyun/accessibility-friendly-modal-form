import { useState, useCallback } from "react";
import type { FormData } from "../types";

export const useFormValidation = () => {
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [announceError, setAnnounceError] = useState<string>("");

  const validateForm = useCallback((formData: FormData): boolean => {
    const newErrors: Partial<FormData> = {};
    let hasErrors = false;

    if (!formData.name.trim()) {
      newErrors.name = "이름을 입력해주세요.";
      hasErrors = true;
    }

    if (!formData.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
      hasErrors = true;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
      hasErrors = true;
    }

    if (!formData.experience.trim()) {
      newErrors.experience = "FE 경력 연차를 선택해주세요.";
      hasErrors = true;
    }

    if (!formData.githubUrl.trim()) {
      newErrors.githubUrl = "GitHub 링크를 입력해주세요.";
      hasErrors = true;
    } else if (!/^https?:\/\/.+/.test(formData.githubUrl)) {
      newErrors.githubUrl = "올바른 URL 형식을 입력해주세요.";
      hasErrors = true;
    }

    setErrors(newErrors);

    if (hasErrors) {
      const errorMessages = Object.values(newErrors);
      const announcement = `폼 검증 실패: ${errorMessages.join(", ")}`;
      setAnnounceError(announcement);

      setTimeout(() => setAnnounceError(""), 100);
    }

    return !hasErrors;
  }, []);

  const clearFieldError = useCallback((field: keyof FormData) => {
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  }, []);

  return {
    errors,
    announceError,
    validateForm,
    clearFieldError,
  };
};
