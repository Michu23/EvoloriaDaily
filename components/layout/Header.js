import Link from 'next/link'

export default function Header() {
  return (
    <header className="navbar navbar-expand-lg navbar-dark" style={{background: 'var(--dark-bg)', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold text-white">
          EvoloriaDaily
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#pricing">Pricing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}