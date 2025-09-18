import { useState, useEffect } from 'react'
import CTAButton from './CTAButton'

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  if (!isVisible) {
    return null
  }

  return (
    <div className="sticky-cta-container">
      <CTAButton
        text="👉 Get Instant Access - $49"
        variant="warning"
        size="large"
        sticky={true}
        className="fw-bold pulse-animation"
        isPaymentButton={true}
        amount={49}
      />
    </div>
  )
}