import CTAButton from '../ui/CTAButton'
import SectionContainer from '../ui/SectionContainer'

export default function UpsellTeaserSection() {
  return (
    <SectionContainer className="py-5 upsell-section d-none" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
      <div className="row">
        <div className="col-lg-8 mx-auto text-center">
          <h2 className="section-header mb-4 fs-3">
            💼 Want to Launch Your Own Platform?
          </h2>
          
          <div className="upsell-content">
            <div className="upsell-preview bg-white bg-opacity-10 rounded-3 p-4 mb-4">
              <h3 className="mb-3 fs-5">White-Label Reseller Program</h3>
              <p className="mb-4">
                Soon, you&apos;ll be able to rebrand EvoloriaDaily with your own logo, colors, and domain. 
                Turn our platform into <strong>YOUR business</strong> for just $5/month.
              </p>
              
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <span className="badge bg-warning text-dark p-2">🎨</span>
                    </div>
                    <h5 className="fs-6">Custom Branding</h5>
                    <p className="small">Your logo, colors, domain</p>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <span className="badge bg-warning text-dark p-2">💰</span>
                    </div>
                    <h5 className="fs-6">Keep 100% Profits</h5>
                    <p className="small">Set your own pricing</p>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <span className="badge bg-warning text-dark p-2">🚀</span>
                    </div>
                    <h5 className="fs-6">Ready-to-Launch</h5>
                    <p className="small">No technical setup needed</p>
                  </div>
                </div>
              </div>
            </div>

            <CTAButton
              text="👉 Learn More About Reseller Access"
              variant="outline-light"
              size="large"
              className="px-4 py-2"
            />
            
            <p className="small mt-3">
              🔥 Early bird pricing: $5/month (Regular: $29/month)
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}