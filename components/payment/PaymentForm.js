import { useState } from 'react';
import PaymentCheckout from './PaymentCheckout';

// Common country codes for international users
const countryCodes = [
  { code: '+1', country: 'United States', flag: '🇺🇸' },
  { code: '+1', country: 'Canada', flag: '🇨🇦' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  { code: '+47', country: 'Norway', flag: '🇳🇴' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰' },
  { code: '+358', country: 'Finland', flag: '🇫🇮' },
  { code: '+48', country: 'Poland', flag: '🇵🇱' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
];

export default function PaymentForm({ amount = 49 }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+1' // Default to US
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!userDetails.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!userDetails.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(userDetails.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!userDetails.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{7,15}$/.test(userDetails.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (7-15 digits)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowCheckout(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  if (showCheckout) {
    return (
      <PaymentCheckout 
        amount={amount}
        userDetails={userDetails}
        onSuccess={(details) => {
          console.log('Payment successful:', details);
          // Redirect to success page or show success message
          window.location.href = '/payment-success';
        }}
        onFailure={(error) => {
          console.error('Payment failed:', error);
          setShowCheckout(false);
        }}
      />
    );
  }

  return (
    <div className="payment-form-container">
      <form onSubmit={handleSubmit} className="payment-form">
        <div className="mb-3">
          <label htmlFor="name" className="form-label text-white">
            Full Name *
          </label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            id="name"
            name="name"
            value={userDetails.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            style={{
              background: 'var(--dark-bg)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--dark-text)'
            }}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label text-white">
            Email Address *
          </label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            id="email"
            name="email"
            value={userDetails.email}
            onChange={handleInputChange}
            placeholder="your@email.com"
            style={{
              background: 'var(--dark-bg)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--dark-text)'
            }}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label text-white">
            Phone Number *
          </label>
          <div className="d-flex gap-2">
            <select
              className="form-select"
              style={{
                width: '140px',
                background: 'var(--dark-bg)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--dark-text)'
              }}
              name="countryCode"
              value={userDetails.countryCode}
              onChange={handleInputChange}
            >
              {countryCodes.map((country) => (
                <option key={`${country.code}-${country.country}`} value={country.code}>
                  {country.flag} {country.code}
                </option>
              ))}
            </select>
            <input
              type="tel"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
              id="phone"
              name="phone"
              value={userDetails.phone}
              onChange={handleInputChange}
              placeholder="Phone number"
              style={{
                background: 'var(--dark-bg)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--dark-text)'
              }}
            />
            {errors.phone && (
              <div className="invalid-feedback d-block">{errors.phone}</div>
            )}
          </div>
        </div>

        <div className="price-summary mb-4 p-3 rounded" 
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-white">Lifetime Access</span>
            <span className="text-warning fw-bold fs-4">${amount}</span>
          </div>
          <small className="text-muted d-block mt-2">
            One-time payment • No recurring fees
          </small>
        </div>

        <button 
          type="submit" 
          className="btn btn-warning btn-lg w-100 fw-bold py-3"
          style={{
            fontSize: '1.2rem',
            boxShadow: '0 8px 25px rgba(255, 193, 7, 0.35)',
            transition: 'all 0.3s ease'
          }}
        >
          👉 Proceed to Payment
        </button>

        <div className="text-center mt-3">
          <small className="text-muted">
            🔒 Your information is secure and encrypted
          </small>
        </div>
      </form>
    </div>
  );
}
