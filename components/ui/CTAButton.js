import { useState } from 'react';
import PaymentModal from '../payment/PaymentModal';

export default function CTAButton({ 
  text, 
  variant = 'primary', 
  size = 'medium', 
  sticky = false, 
  onClick,
  className = '',
  isPaymentButton = false,
  amount = 49
}) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const sizeClasses = {
    small: 'btn-sm',
    medium: '',
    large: 'btn-lg'
  }

  const baseClasses = `btn btn-${variant} cta-button ${sizeClasses[size]} ${className}`
  const finalClasses = sticky ? `${baseClasses} sticky-cta` : baseClasses

  const handleClick = () => {
    if (isPaymentButton) {
      setShowPaymentModal(true);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <>
      <button 
        className={finalClasses}
        onClick={handleClick}
        type="button"
      >
        {text}
      </button>
      
      {isPaymentButton && (
        <PaymentModal 
          show={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          amount={amount}
        />
      )}
    </>
  )
}