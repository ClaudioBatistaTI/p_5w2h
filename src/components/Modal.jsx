import React from 'react';

export default function Modal({ modal, setModal }) {
  if (!modal.show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{modal.title}</h3>
        <p>{modal.text}</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setModal({ ...modal, show: false })}>
            Cancelar
          </button>
          <button 
            className="btn btn-danger" 
            onClick={() => {
              modal.onConfirm();
              setModal({ ...modal, show: false });
            }}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}