// The small line at the top of every page
export default function RunningHead({ label = 'Daily Speaking' }) {
  return <p className="book-running">{new Date().getFullYear()} <strong>{label}</strong></p>
}
