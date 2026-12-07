export default function Rating({ rate = 0, count = 0 }) {
  return (
    <span className="rating" title={`${rate} out of 5`}>
      <span className="rating__star" aria-hidden="true">★</span>
      <strong>{rate.toFixed(1)}</strong>
      <span className="rating__count">({count})</span>
    </span>
  );
}
