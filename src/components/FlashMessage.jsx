// src/components/FlashMessage.jsx
import { useEffect } from "react";

/**
 * FlashMessage Component
 *
 * Displays a temporary alert/toast message that auto-dismisses after 5 seconds.
 * Can also be dismissed manually by clicking the close button.
 *
 * Props:
 * - message (string): The text to display in the flash message.
 * - type (string): Message type ("info", "success", "error", "warning"). Defaults to "info".
 * - onClose (function): Callback fired when the message is dismissed.
 */
export default function FlashMessage({ message, type = "info", onClose }) {
  // Auto-dismiss the message after 5 seconds
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose?.(); // Optional chaining ensures onClose is called only if provided
    }, 5000);

    // Cleanup timer when component unmounts or message changes
    return () => clearTimeout(timer);
  }, [message, onClose]);

  // Do not render anything if no message is provided
  if (!message) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={`flash-message ${type}`} // Dynamic styling based on type
    >
      <span>{message}</span>

      {/* Dismiss button */}
      <button
        type="button"
        className="flash-close"
        aria-label="Close message"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}
