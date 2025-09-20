import React, { useCallback, useState } from "react";
import { useModal } from "../contexts/ModalContext";
import Toast from "./Toast";

const containerStyle: React.CSSProperties = {
  padding: "40px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
};

const buttonStyle: React.CSSProperties = {
  padding: "12px 24px",
  fontSize: "1.1rem",
  background: "linear-gradient(90deg, #3b82f6, transparent) #3b82f6",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "16px",
};

const ModalFormPage = React.memo(() => {
  const { openModal } = useModal();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleOpenModal = useCallback(async () => {
    const result = await openModal();
    if (result) {
      setToastMessage(`🎉 ${result.name}님의 신청서가 성공적으로 제출되었습니다!`);
      setShowToast(true);
    }
  }, [openModal]);

  return (
    <div style={containerStyle}>
      <button onClick={handleOpenModal} style={buttonStyle}>
        🚀 신청 폼 작성하기
      </button>
      
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
    </div>
  );
});

ModalFormPage.displayName = "ModalFormPage";

export default ModalFormPage;
