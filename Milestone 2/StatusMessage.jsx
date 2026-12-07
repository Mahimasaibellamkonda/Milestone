export function Loader({ label = 'Loading…' }) {
  return (
    <div className="status" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <p className="status__title">We couldn’t load that</p>
      <p>{message}. Check your connection and try again.</p>
      {onRetry && <button className="btn btn--primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}
