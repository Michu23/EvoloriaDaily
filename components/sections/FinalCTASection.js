import CTAButton from '../ui/CTAButton'
import SectionContainer from '../ui/SectionContainer'

export default function FinalCTASection() {
  return (
    <SectionContainer className="py-5 final-cta-section" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="row">
        <div className="col-lg-10 mx-auto text-center">
          <h1 className="fw-bold mb-4 fs-2">
            🌟 Join EvoloriaDaily Today – Create, Sell & Evolve with Us
          </h1>
          
          <p className="fs-5 mb-5">
            No recurring fees. Weekly drops. Community-driven. <strong>Lifetime access.</strong>
          </p>
          
          <div className="final-cta-content mb-5">
            <div className="row justify-content-center">
              <div className="col-md-4 mb-4">
                <div className="benefit-card bg-white bg-opacity-10 rounded-3 p-4 h-100">
                  <div className="benefit-icon mb-3">
                    <span className="fs-1">🎯</span>
                  </div>
                  <h4 className="fs-5">Everything You Need</h4>
                  <p className="small">Templates, themes, prompts, B-rolls, and more</p>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="benefit-card bg-white bg-opacity-10 rounded-3 p-4 h-100">
                  <div className="benefit-icon mb-3">
                    <span className="fs-1">🔄</span>
                  </div>
                  <h4 className="fs-5">Weekly Updates</h4>
                  <p className="small">Fresh content delivered every week</p>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="benefit-card bg-white bg-opacity-10 rounded-3 p-4 h-100">
                  <div className="benefit-icon mb-3">
                    <span className="fs-1">👥</span>
                  </div>
                  <h4 className="fs-5">Community Driven</h4>
                  <p className="small">You vote on what gets built next</p>
                </div>
              </div>
            </div>
          </div>

          <div className="massive-cta mb-4">
            <CTAButton
              text="👉 Yes, I'm Ready to Join EvoloriaDaily"
              variant="warning"
              size="large"
              className="px-4 py-3 fs-5 fw-bold massive-button"
              isPaymentButton={true}
              amount={49}
            />
          </div>
          
          <div className="final-urgency">
            <p className="text-warning mb-2">
              ⚠️ Hurry — launch pricing increases after the next 100 members.
            </p>
            <p className="small text-light">
              ⚡ Join 1,000+ entrepreneurs building their digital future
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}