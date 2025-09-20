import React, { useEffect, useRef, useCallback } from "react";

interface AlertDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2000,
};

const dialogStyle: React.CSSProperties = {
  backgroundColor: "white",
  borderRadius: "12px",
  padding: "24px",
  maxWidth: "400px",
  width: "90%",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
  animation: "fadeIn 0.15s ease-out",
};

const titleStyle: React.CSSProperties = {
  margin: "0 0 12px 0",
  fontSize: "1.25rem",
  fontWeight: "600",
  color: "#1a1a1a",
};

const messageStyle: React.CSSProperties = {
  margin: "0 0 24px 0",
  color: "#666",
  lineHeight: "1.5",
};

const buttonContainerStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  justifyContent: "flex-end",
};

const cancelButtonStyle: React.CSSProperties = {
  padding: "10px 20px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  backgroundColor: "#f8f9fa",
  color: "#6b7280",
  fontSize: "0.95rem",
  cursor: "pointer",
  fontWeight: "500",
};

const confirmButtonStyle: React.CSSProperties = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#2563eb",
  color: "white",
  fontSize: "0.95rem",
  cursor: "pointer",
  fontWeight: "600",
};

const AlertDialog = React.memo(({
  isOpen,
  title,
  message,
  confirmText = "확인",
  cancelText = "취소",
  onConfirm,
  onCancel,
}: AlertDialogProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isOpen && titleRef.current) {
      titleRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onCancel();
      }
    },
    [onCancel]
  );

  if (!isOpen) return null;

  return (
    <div
      className="alert-dialog-overlay"
      onClick={handleOverlayClick}
      style={overlayStyle}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-title"
        aria-describedby="alert-message"
        style={dialogStyle}
      >
        <h2
          ref={titleRef}
          id="alert-title"
          tabIndex={-1}
          style={titleStyle}
        >
          {title}
        </h2>
        
        <p id="alert-message" style={messageStyle}>
          {message}
        </p>

        <div style={buttonContainerStyle}>
          <button
            type="button"
            onClick={onCancel}
            style={cancelButtonStyle}
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={confirmButtonStyle}
          >
            {confirmText}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .alert-dialog-overlay * {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
});

AlertDialog.displayName = "AlertDialog";

export default AlertDialog;