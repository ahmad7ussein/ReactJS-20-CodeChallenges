import { useState } from "react";

export default function Challenge19_Modal() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      close();
    }
  };

  return (
    <div className="section">
      <button className="button" type="button" onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleOverlayClick}>
          <div className="modal">
            <h3>Modal Title</h3>
            <p>This is a simple modal dialog.</p>
            <button className="button secondary" type="button" onClick={close}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
