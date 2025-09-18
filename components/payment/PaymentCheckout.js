import { useState, useEffect } from 'react';
import { load } from '@cashfreepayments/cashfree-js';
import axios from 'axios';

export default function PaymentCheckout({ amount = 49, userDetails = {}, onSuccess, onFailure }) {
  const [cashfree, setCashfree] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentSessionId, setPaymentSessionId] = useState(null);

  // Initialize Cashfree SDK
  useEffect(() => {
    const initializeSDK = async () => {
      try {
        const cashfreeInstance = await load({
          mode: process.env.NEXT_PUBLIC_CASHFREE_ENV || "sandbox"
        });
        setCashfree(cashfreeInstance);
      } catch (error) {
        console.error('Failed to initialize Cashfree SDK:', error);
      }
    };
    initializeSDK();
  }, []);

  // Create order and initiate payment
  const handlePayment = async () => {
    if (!cashfree) {
      alert('Payment system is loading. Please try again.');
      return;
    }

    setLoading(true);
    
    try {
      // Step 1: Create order on backend
      const orderResponse = await axios.post('/api/create-order', {
        amount: amount,
        customerPhone: userDetails.phone || '9999999999',
        customerEmail: userDetails.email || 'customer@example.com',
        customerName: userDetails.name || 'Customer Name',
        countryCode: userDetails.countryCode || '+1'
      });

      if (!orderResponse.data.success) {
        throw new Error('Failed to create order');
      }

      const { paymentSessionId: sessionId, orderId } = orderResponse.data;
      setPaymentSessionId(sessionId);

      // Step 2: Configure checkout options
      const checkoutOptions = {
        paymentSessionId: sessionId,
        redirectTarget: '_modal', // Opens in a modal
        appearance: {
          theme: 'dark',
          width: '100%',
          height: '600px',
        }
      };

      // Step 3: Open Cashfree checkout
      const result = await cashfree.checkout(checkoutOptions);
      
      if (result.error) {
        console.error('Payment error:', result.error);
        if (onFailure) onFailure(result.error);
        alert('Payment failed. Please try again.');
      }
      
      if (result.paymentDetails) {
        console.log('Payment completed:', result.paymentDetails);
        
        // Check payment status from backend
        const statusResponse = await axios.get(`/api/payment-status?orderId=${orderId}`);
        
        if (statusResponse.data.paymentStatus === 'SUCCESS') {
          if (onSuccess) onSuccess(result.paymentDetails);
          alert('Payment successful! Welcome to EvoloriaDaily!');
        } else {
          if (onFailure) onFailure(result.paymentDetails);
          alert('Payment was not successful. Please try again.');
        }
      }
    } catch (error) {
      console.error('Payment process error:', error);
      alert('Something went wrong. Please try again.');
      if (onFailure) onFailure(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-checkout-container">
      <button 
        onClick={handlePayment}
        disabled={loading || !cashfree}
        className="btn btn-warning btn-lg px-5 py-3 fw-bold"
        style={{
          fontSize: '1.2rem',
          boxShadow: '0 8px 25px rgba(255, 193, 7, 0.35)',
          transition: 'all 0.3s ease'
        }}
      >
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Processing...
          </>
        ) : (
          <>👉 Get Instant Access - ${amount}</>
        )}
      </button>
      
      <div className="payment-info mt-3">
        <small className="text-muted d-block">
          🔒 Secure payment powered by Cashfree
        </small>
        <small className="text-muted d-block">
          💳 All major cards, UPI, Net Banking accepted
        </small>
      </div>
      
      {/* Container for Cashfree checkout (if using embedded mode) */}
      <div id="cf_checkout"></div>
    </div>
  );
}
