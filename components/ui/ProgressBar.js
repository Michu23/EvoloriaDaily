export default function ProgressBar({ current, total, label }) {
  const percentage = Math.round((current / total) * 100)

  return (
    <div className="progress-container">
      {label && (
        <div className="d-flex justify-content-between mb-2">
          <span className="fw-medium">{label}</span>
          <span className="text-muted">{current}/{total}</span>
        </div>
      )}
      <div className="progress">
        <div 
          className="progress-bar" 
          role="progressbar" 
          style={{ width: `${percentage}%` }}
          aria-valuenow={current}
          aria-valuemin="0"
          aria-valuemax={total}
        >
          {percentage}%
        </div>
      </div>
    </div>
  )
}