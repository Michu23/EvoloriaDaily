import { useState } from 'react';
import PaymentForm from './PaymentForm';

export default function PaymentModal({ show, onClose, amount = 49 }) {
  if (!show) return null;

  return (
    <div 
      className="modal-backdrop"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div 
        className="modal-content"
        style={{
          background: 'var(--card-bg)',
          borderRadius: '1rem',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header p-4 border-bottom" 
          style={{borderColor: 'rgba(255,255,255,0.1)'}}>
          <h3 className="mb-0 text-white">
            🚀 Complete Your Purchase
          </h3>
          <button 
            onClick={onClose}
            className="btn-close btn-close-white"
            aria-label="Close"
            style={{
              position: 'absolute',
              right: '20px',
              top: '20px'
            }}
          />
        </div>
        
        <div className="modal-body p-4">
          <PaymentForm amount={amount} />
        </div>
      </div>
    </div>
  );
}
