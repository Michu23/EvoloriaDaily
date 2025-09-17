export default function SectionContainer({ 
  children, 
  className = '', 
  background = 'default',
  id 
}) {
  const backgroundClasses = {
    default: '',
    light: 'bg-light',
    dark: 'bg-dark text-light',
    primary: 'bg-primary text-light'
  }

  const containerClasses = `section-container ${backgroundClasses[background]} ${className}`

  return (
    <section className={containerClasses} id={id}>
      <div className="container">
        {children}
      </div>
    </section>
  )
}