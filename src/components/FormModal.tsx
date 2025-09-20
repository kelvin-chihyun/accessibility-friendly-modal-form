import React, { useCallback, useState } from "react";
import { useFormData } from "../hooks/useFormData";
import { useFormValidation } from "../hooks/useFormValidation";
import { useFocusManagement } from "../hooks/useFocusManagement";
import AlertDialog from "./AlertDialog";
import type { FormModalProps } from "../types";

// 스타일 객체들을 컴포넌트 외부로 이동하여 참조 안정성 확보
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContentStyle: React.CSSProperties = {
  backgroundColor: "white",
  borderRadius: "8px",
  padding: "24px",
  maxWidth: "500px",
  width: "90%",
  maxHeight: "90vh",
  overflow: "auto",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
};

const titleStyle: React.CSSProperties = {
  margin: "0 0 8px 0",
  fontSize: "1.5rem",
  fontWeight: "bold",
};

const descriptionStyle: React.CSSProperties = {
  margin: "0 0 24px 0",
  color: "#666",
};

const announcementStyle: React.CSSProperties = {
  position: "absolute",
  left: "-10000px",
  top: "auto",
  width: "1px",
  height: "1px",
  overflow: "hidden",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "4px",
  fontWeight: "500",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: "4px",
  fontSize: "1rem",
  boxSizing: "border-box",
};

const errorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "0.875rem",
  marginTop: "4px",
};

const fieldsetStyle: React.CSSProperties = {
  border: "none",
  padding: "0",
  margin: "0",
};

const legendStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "4px",
  fontWeight: "500",
  padding: "0",
};

const selectStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: "8px",
  fontSize: "1rem",
  boxSizing: "border-box",
  backgroundColor: "white",
  cursor: "pointer",
};

const buttonContainerStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  justifyContent: "flex-end",
};

const cancelButtonStyle: React.CSSProperties = {
  padding: "12px 24px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  backgroundColor: "#f8f9fa",
  color: "#374151",
  fontSize: "1rem",
  cursor: "pointer",
  fontWeight: "500",
};

const submitButtonStyle: React.CSSProperties = {
  padding: "12px 24px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#3b82f6",
  color: "white",
  fontSize: "1rem",
  cursor: "pointer",
  fontWeight: "600",
};

const FormModal = React.memo(({ onClose }: FormModalProps) => {
  const { errors, announceError, validateForm, clearFieldError } =
    useFormValidation();
  const { formData, handleInputChange } = useFormData(clearFieldError, errors);
  const { modalRef, titleRef } = useFocusManagement(onClose);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (validateForm(formData)) {
        setShowSubmitDialog(true);
      }
    },
    [formData, validateForm]
  );

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onClose(null);
      }
    },
    [onClose]
  );

  const handleCancel = useCallback(() => {
    setShowCancelDialog(true);
  }, []);

  const handleConfirmCancel = useCallback(() => {
    setShowCancelDialog(false);
    onClose(null);
  }, [onClose]);

  const handleConfirmSubmit = useCallback(() => {
    setShowSubmitDialog(false);
    onClose(formData);
  }, [onClose, formData]);

  const getInputStyle = useCallback(
    (hasError: boolean) => ({
      ...inputStyle,
      border: `1px solid ${hasError ? "#dc2626" : "#d1d5db"}`,
    }),
    []
  );

  const getSelectStyle = useCallback(
    (hasError: boolean) => ({
      ...selectStyle,
      border: `2px solid ${hasError ? "#dc2626" : "#d1d5db"}`,
    }),
    []
  );

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      style={overlayStyle}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        className="modal-content"
        style={modalContentStyle}
      >
        <h2 ref={titleRef} id="modal-title" tabIndex={-1} style={titleStyle}>
          신청 폼
        </h2>

        <p id="modal-description" style={descriptionStyle}>
          이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
        </p>

        <div aria-live="assertive" aria-atomic="true" style={announcementStyle}>
          {announceError}
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <label htmlFor="name" style={labelStyle}>
              이름 / 닉네임
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
              style={getInputStyle(!!errors.name)}
            />
            {errors.name && (
              <div id="name-error" role="alert" style={errorStyle}>
                {errors.name}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label htmlFor="email" style={labelStyle}>
              이메일
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              required
              style={getInputStyle(!!errors.email)}
            />
            {errors.email && (
              <div id="email-error" role="alert" style={errorStyle}>
                {errors.email}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label htmlFor="experience" style={labelStyle}>
              FE 경력 연차
            </label>
            <select
              id="experience"
              value={formData.experience}
              onChange={handleInputChange("experience")}
              aria-invalid={!!errors.experience}
              aria-describedby={
                errors.experience ? "experience-error" : undefined
              }
              required
              style={getSelectStyle(!!errors.experience)}
            >
              <option value="" disabled>
                선택해주세요
              </option>
              <option value="0-3년">0-3년</option>
              <option value="4-7년">4-7년</option>
              <option value="8년 이상">8년 이상</option>
            </select>
            {errors.experience && (
              <div id="experience-error" role="alert" style={errorStyle}>
                {errors.experience}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label htmlFor="githubUrl" style={labelStyle}>
              GitHub 링크 (선택)
            </label>
            <input
              id="githubUrl"
              type="url"
              value={formData.githubUrl}
              onChange={handleInputChange("githubUrl")}
              placeholder="https://github.com/username"
              aria-invalid={!!errors.githubUrl}
              aria-describedby={
                errors.githubUrl ? "githubUrl-error" : undefined
              }
              required
              style={getInputStyle(!!errors.githubUrl)}
            />
            {errors.githubUrl && (
              <div id="githubUrl-error" role="alert" style={errorStyle}>
                {errors.githubUrl}
              </div>
            )}
          </div>

          <div style={buttonContainerStyle}>
            <button
              type="button"
              onClick={handleCancel}
              style={cancelButtonStyle}
            >
              취소
            </button>
            <button type="submit" style={submitButtonStyle}>
              제출하기
            </button>
          </div>
        </form>
      </div>

      <AlertDialog
        isOpen={showCancelDialog}
        title="작성 취소"
        message="작성 중인 내용이 삭제됩니다. 정말 취소하시겠습니까?"
        confirmText="취소하기"
        cancelText="계속 작성"
        onConfirm={handleConfirmCancel}
        onCancel={() => setShowCancelDialog(false)}
      />

      <AlertDialog
        isOpen={showSubmitDialog}
        title="신청서 제출"
        message="신청서를 제출하시겠습니까? 제출 후에는 수정할 수 없습니다."
        confirmText="제출하기"
        cancelText="다시 확인"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowSubmitDialog(false)}
      />
    </div>
  );
});

FormModal.displayName = "FormModal";

export default FormModal;
