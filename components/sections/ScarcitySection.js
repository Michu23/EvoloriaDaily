import CTAButton from '../ui/CTAButton'
import ProgressBar from '../ui/ProgressBar'
import SectionContainer from '../ui/SectionContainer'

export default function ScarcitySection() {
  return (
    <SectionContainer background="dark" className="py-5 scarcity-section">
      <div className="row">
        <div className="col-lg-8 mx-auto text-center">
          <h2 className="section-header mb-4 text-warning">
            ⏳ Launch Pricing Ends Soon
          </h2>
          
          <div className="scarcity-content mb-5">
            <p className="fs-4 mb-4">
              <strong>76/100 spots already claimed at $49.</strong>
            </p>
            <p className="fs-5 mb-4">
              Once this milestone closes, the price jumps to <span className="text-danger fw-bold">$79</span>.
            </p>
            
            <div className="progress-container mb-4">
              <ProgressBar 
                current={76} 
                total={100} 
                label="Launch Pricing Spots Remaining"
              />
            </div>
          </div>

          <CTAButton
            text="👉 Lock in Lifetime Access Now"
            variant="warning"
            size="large"
            className="px-5 py-3 fs-4 fw-bold pulse-animation"
          />
          
          <p className="microcopy mt-3 text-warning">
            ⚠️ Only 24 spots left at this price!
          </p>
        </div>
      </div>
    </SectionContainer>
  )
}