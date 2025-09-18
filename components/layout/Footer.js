export default function Footer() {
  return (
    <footer className="py-4 mt-5" style={{background: 'var(--darker-bg)', borderTop: '1px solid rgba(255,255,255,0.1)'}}>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>EvoloriaDaily</h5>
            <p className="mb-0">Your one-stop solution for digital products that evolve daily.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="mb-2">
              <a href="#" className="text-light me-3">Privacy Policy</a>
              <a href="#" className="text-light me-3">Terms of Service</a>
              <a href="#" className="text-light">Contact</a>
            </div>
            <p className="mb-0">&copy; 2024 EvoloriaDaily. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}