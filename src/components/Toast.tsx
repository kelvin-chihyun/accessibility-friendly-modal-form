import React, { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
  type?: "success" | "error" | "info";
}

const getToastStyle = (isVisible: boolean, type: "success" | "error" | "info"): React.CSSProperties => {
  const baseColors = {
    success: { bg: "#059669", border: "#10b981" },
    error: { bg: "#dc2626", border: "#ef4444" },
    info: { bg: "#3b82f6", border: "#60a5fa" },
  };

  return {
    position: "fixed",
    bottom: "24px",
    left: "50%",
    transform: `translateX(-50%) translateY(${isVisible ? "0" : "100px"})`,
    backgroundColor: baseColors[type].bg,
    color: "white",
    padding: "16px 24px",
    borderRadius: "12px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
    zIndex: 3000,
    maxWidth: "90vw",
    width: "auto",
    minWidth: "300px",
    textAlign: "center",
    fontSize: "1rem",
    fontWeight: "500",
    opacity: isVisible ? 1 : 0,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: `2px solid ${baseColors[type].border}`,
    backdropFilter: "blur(8px)",
  };
};

const iconStyle: React.CSSProperties = {
  marginRight: "8px",
  fontSize: "1.1rem",
};

const Toast = React.memo(({
  message,
  isVisible,
  onClose,
  duration = 4000,
  type = "success",
}: ToastProps) => {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [isVisible, duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "info":
        return "ℹ️";
      default:
        return "✅";
    }
  };

  if (!shouldRender) return null;

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={getToastStyle(isVisible, type)}
      >
        <span style={iconStyle}>{getIcon()}</span>
        {message}
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          [role="status"] {
            transition: none !important;
            transform: translateX(-50%) translateY(0) !important;
          }
        }
        
        @media (max-width: 480px) {
          [role="status"] {
            left: 16px !important;
            right: 16px !important;
            transform: translateY(${isVisible ? "0" : "100px"}) !important;
            minWidth: auto !important;
            maxWidth: none !important;
            width: calc(100vw - 32px) !important;
          }
        }
      `}</style>
    </>
  );
});

Toast.displayName = "Toast";

export default Toast;