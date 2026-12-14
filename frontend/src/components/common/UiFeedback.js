import React, { useEffect, useState } from "react";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import "../styles/feedback.css";

const toastListeners = new Set();
const confirmListeners = new Set();
let toastCounter = 0;

function emitToast(type, message) {
  const id = ++toastCounter;
  const payload = { id, type, message: String(message || "") };
  toastListeners.forEach((fn) => fn(payload));
}

export const toast = {
  success: (message) => emitToast("success", message),
  error: (message) => emitToast("error", message),
  info: (message) => emitToast("info", message),
};

export function confirmDialog({
  title = "Confirm Action",
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
} = {}) {
  return new Promise((resolve) => {
    if (confirmListeners.size === 0) {
      resolve(window.confirm(message));
      return;
    }
    confirmListeners.forEach((fn) =>
      fn({ title, message, confirmText, cancelText, variant, resolve })
    );
  });
}

export function RouteLoader() {
  return (
    <div className="vet-route-loader" role="status" aria-live="polite">
      <div className="vet-route-spinner" />
      <span>Loading module...</span>
    </div>
  );
}

export default function UiFeedbackHost() {
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);

  useEffect(() => {
    const onToast = (item) => {
      setToasts((prev) => [...prev.slice(-3), item]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== item.id));
      }, 3400);
    };
    const onConfirm = (req) => setDialog(req);

    toastListeners.add(onToast);
    confirmListeners.add(onConfirm);
    return () => {
      toastListeners.delete(onToast);
      confirmListeners.delete(onConfirm);
    };
  }, []);

  useEffect(() => {
    if (!dialog) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        dialog.resolve(false);
        setDialog(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dialog]);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const closeDialog = (result) => {
    if (!dialog) return;
    dialog.resolve(result);
    setDialog(null);
  };

  return (
    <>
      <div className="vet-toast-stack" aria-live="polite" aria-atomic="true">
        {toasts.map((t) => (
          <div key={t.id} className={`vet-toast vet-toast-${t.type}`}>
            <span className="vet-toast-icon">
              {t.type === "success" ? (
                <CheckCircleRoundedIcon sx={{ fontSize: 19 }} />
              ) : t.type === "error" ? (
                <ErrorOutlineRoundedIcon sx={{ fontSize: 19 }} />
              ) : (
                <InfoOutlinedIcon sx={{ fontSize: 19 }} />
              )}
            </span>
            <span className="vet-toast-msg">{t.message}</span>
            <button
              type="button"
              className="vet-toast-close"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
            >
              <CloseRoundedIcon sx={{ fontSize: 15 }} />
            </button>
          </div>
        ))}
      </div>

      {dialog && (
        <div
          className="vet-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => closeDialog(false)}
        >
          <div
            className="vet-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`vet-modal-badge vet-modal-badge-${dialog.variant}`}>
              <WarningAmberRoundedIcon sx={{ fontSize: 22 }} />
            </div>
            <h3 className="vet-modal-title">{dialog.title}</h3>
            <p className="vet-modal-message">{dialog.message}</p>
            <div className="vet-modal-actions">
              <button
                type="button"
                className="vet-modal-btn vet-modal-cancel"
                onClick={() => closeDialog(false)}
              >
                {dialog.cancelText}
              </button>
              <button
                type="button"
                className={`vet-modal-btn vet-modal-confirm-${dialog.variant}`}
                onClick={() => closeDialog(true)}
                autoFocus
              >
                {dialog.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
