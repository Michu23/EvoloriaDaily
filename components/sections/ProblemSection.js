import CTAButton from '../ui/CTAButton'
import SectionContainer from '../ui/SectionContainer'

export default function ProblemSection() {
  return (
    <SectionContainer background="light" className="py-5 problem-section">
      <div className="row">
        <div className="col-lg-10 mx-auto text-center">
          <h2 className="section-header mb-5">
            😩 Struggling to Find the Right Digital Resources Every Week?
          </h2>
          
          <div className="row mb-5">
            <div className="col-md-4 mb-4">
              <div className="problem-item p-4 bg-white rounded-3 shadow-sm h-100">
                <h4 className="text-danger mb-3">One week you&apos;re paying Canva Pro.</h4>
                <p className="text-muted">Expensive monthly subscriptions for limited templates</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="problem-item p-4 bg-white rounded-3 shadow-sm h-100">
                <h4 className="text-danger mb-3">The next week it&apos;s Envato Elements.</h4>
                <p className="text-muted">Another subscription for stock assets and themes</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="problem-item p-4 bg-white rounded-3 shadow-sm h-100">
                <h4 className="text-danger mb-3">Then you&apos;re buying prompts, stock reels, and themes on the side.</h4>
                <p className="text-muted">Scattered purchases across multiple platforms</p>
              </div>
            </div>
          </div>

          <div className="solution-callout mb-5">
            <h3 className="mb-4">👉 It&apos;s overwhelming, expensive, and still not enough.</h3>
          </div>

          <div className="promise-section">
            <h3 className="mb-4 text-success fw-bold">
              EvoloriaDaily brings it all under one roof:
            </h3>
            
            <div className="row">
              <div className="col-md-6 mb-3">
                <ul className="feature-list text-start">
                  <li>✅ Canva templates</li>
                  <li>✅ Shopify themes</li>
                  <li>✅ AI prompts</li>
                </ul>
              </div>
              <div className="col-md-6 mb-3">
                <ul className="feature-list text-start">
                  <li>✅ B-rolls & reels</li>
                  <li>✅ And NEW resources every week, voted by YOU</li>
                </ul>
              </div>
            </div>

            <CTAButton
              text="👉 Claim My Vault Now"
              variant="success"
              size="large"
              className="mt-4 px-5 py-3"
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}