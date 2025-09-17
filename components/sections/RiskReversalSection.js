import SectionContainer from '../ui/SectionContainer'

export default function RiskReversalSection() {
  return (
    <SectionContainer background="light" className="py-5 risk-reversal-section">
      <div className="row">
        <div className="col-lg-8 mx-auto text-center">
          <h2 className="section-header mb-4">
            💡 Zero Risk. 100% Confidence.
          </h2>
          
          <div className="risk-reversal-content">
            <div className="guarantee-box bg-white p-5 rounded-3 shadow-lg mb-4">
              <div className="guarantee-icon mb-3">
                <span className="badge bg-success fs-1 p-3 rounded-circle">✓</span>
              </div>
              
              <h3 className="text-success mb-3">7-Day Money-Back Guarantee</h3>
              
              <p className="fs-5 mb-4">
                Try EvoloriaDaily for 7 days. If you&apos;re not blown away, we&apos;ll refund you instantly — no questions asked.
              </p>
              
              <div className="guarantee-features">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="feature-item d-flex align-items-center">
                      <span className="text-success me-2">✓</span>
                      <span>Full access for 7 days</span>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-item d-flex align-items-center">
                      <span className="text-success me-2">✓</span>
                      <span>No questions asked</span>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-item d-flex align-items-center">
                      <span className="text-success me-2">✓</span>
                      <span>Instant refund process</span>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature-item d-flex align-items-center">
                      <span className="text-success me-2">✓</span>
                      <span>Keep what you downloaded</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="trust-logos">
              <p className="text-muted mb-3">Secure payments powered by:</p>
              <div className="d-flex justify-content-center align-items-center gap-4">
                <div className="trust-logo">
                  <span className="badge bg-primary p-2">🔒 Stripe</span>
                </div>
                <div className="trust-logo">
                  <span className="badge bg-info p-2">💳 RazorPay</span>
                </div>
                <div className="trust-logo">
                  <span className="badge bg-success p-2">🛡️ SSL Secured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}