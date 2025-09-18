import CTAButton from '../ui/CTAButton'
import SectionContainer from '../ui/SectionContainer'

export default function HeroSection() {
  return (
    <SectionContainer className="py-5 hero-section">
      <div className="row align-items-center min-vh-75">
        <div className="col-lg-10 mx-auto text-center">
          <h1 className="hero-title mb-4">
            <span className="text-primary"
              style={{
                fontSize: '4rem',
                fontWeight: 'bold',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
              }}
            >EvoloriaDaily</span>
            <br />For Daily Evolving Digital Products
          </h1>
          <p className="lead mb-4 fs-3">
            A One-Stop Vault for Templates, Prompts, B-Rolls & Digital Products.
            <br />
            <strong>New Drops Every Week. Built Together with Our Community.</strong>
          </p>

          {/* Video Placeholder */}
          <div className="video-placeholder mb-4 mx-auto" style={{ maxWidth: '600px' }}>
            <div className="ratio ratio-16x9 bg-dark rounded-3 d-flex align-items-center justify-content-center">
              <div className="text-white text-center">
                <i className="bi bi-play-circle fs-1 mb-2"></i>
                <p className="mb-0">🎥 Short demo video of dashboard + weekly updates</p>
              </div>
            </div>
          </div>

          <div className="price-line mb-4">
            <h2 className="text-warning fw-bold fs-2 mb-2">
              💥 Get Lifetime Access Today for Just <span className="text-success">$49</span>
              </h2>
              <p className="text-muted fs-5">(Next Price: $79)</p>
          </div>

          <CTAButton
            text="👉 Get Instant Access"
            variant="warning"
            size="large"
            className="mb-3 px-5 py-3 fs-4 fw-bold"
            isPaymentButton={true}
            amount={49}
          />

          <p className="microcopy">
            ⚡ Limited spots available at launch pricing - Only 24 spots left!
          </p>
        </div>
      </div>
    </SectionContainer>
  )
}