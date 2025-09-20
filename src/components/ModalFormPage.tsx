import React, { useCallback } from "react";
import { useModal } from "../contexts/ModalContext";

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

  const handleOpenModal = useCallback(async () => {
    const result = await openModal();
    if (result) {
      alert(
        `제출 완료!\n이름: ${result.name}\n이메일: ${result.email}\nFE 경력: ${result.experience}\nGitHub: ${result.githubUrl}`
      );
    } else {
      alert("취소되었습니다.");
    }
  }, [openModal]);

  return (
    <div style={containerStyle}>
      <button onClick={handleOpenModal} style={buttonStyle}>
        🚀 신청 폼 작성하기
      </button>
    </div>
  );
});

ModalFormPage.displayName = "ModalFormPage";

export default ModalFormPage;
