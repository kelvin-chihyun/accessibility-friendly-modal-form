import { useEffect, useRef, useCallback } from "react";

export const useFocusManagement = (onClose: (result: any) => void) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerElement = useRef<Element | null>(null);

  useEffect(() => {
    triggerElement.current = document.activeElement;

    if (titleRef.current) {
      titleRef.current.focus();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      if (
        triggerElement.current &&
        triggerElement.current instanceof HTMLElement
      ) {
        triggerElement.current.focus();
      }
    };
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose(null);
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[
          focusableElements.length - 1
        ] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return {
    modalRef,
    titleRef,
  };
};
