import SectionContainer from '../ui/SectionContainer'

export default function CommunitySection() {
  return (
    <SectionContainer className="py-5 community-section" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="row">
        <div className="col-lg-10 mx-auto text-center">
          <h2 className="section-header mb-5">
            👥 A Community of Digital Entrepreneurs
          </h2>
          
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4">
              <div className="community-content text-start">
                <p className="fs-5 mb-4">
                  EvoloriaDaily is more than just downloads. It&apos;s a movement where creators vote, request, and shape what gets built next.
                </p>
                
                <div className="community-benefits">
                  <div className="benefit-item mb-3 d-flex align-items-center">
                    <div className="benefit-icon me-3">
                      <span className="badge bg-warning text-dark fs-6 p-2">🗳️</span>
                    </div>
                    <div>
                      <strong>You decide the next drops.</strong>
                    </div>
                  </div>
                  
                  <div className="benefit-item mb-3 d-flex align-items-center">
                    <div className="benefit-icon me-3">
                      <span className="badge bg-warning text-dark fs-6 p-2">🔔</span>
                    </div>
                    <div>
                      <strong>You get notified instantly when they&apos;re live.</strong>
                    </div>
                  </div>
                  
                  <div className="benefit-item mb-3 d-flex align-items-center">
                    <div className="benefit-icon me-3">
                      <span className="badge bg-warning text-dark fs-6 p-2">🚀</span>
                    </div>
                    <div>
                      <strong>You grow alongside 1,000+ entrepreneurs building their digital future.</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 mb-4">
              <div className="community-visual bg-white bg-opacity-10 rounded-3 p-4">
                <div className="text-center">
                  <h4 className="mb-3">Community Stats</h4>
                  <div className="row">
                    <div className="col-4">
                      <div className="stat-item">
                        <h3 className="text-warning">1,000+</h3>
                        <p className="small">Active Members</p>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-item">
                        <h3 className="text-warning">500+</h3>
                        <p className="small">Resources Added</p>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-item">
                        <h3 className="text-warning">24/7</h3>
                        <p className="small">Community Support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}