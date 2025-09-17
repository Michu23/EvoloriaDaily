export default function CTAButton({ 
  text, 
  variant = 'primary', 
  size = 'medium', 
  sticky = false, 
  onClick,
  className = '' 
}) {
  const sizeClasses = {
    small: 'btn-sm',
    medium: '',
    large: 'btn-lg'
  }

  const baseClasses = `btn btn-${variant} cta-button ${sizeClasses[size]} ${className}`
  const finalClasses = sticky ? `${baseClasses} sticky-cta` : baseClasses

  return (
    <button 
      className={finalClasses}
      onClick={onClick}
      type="button"
    >
      {text}
    </button>
  )
}