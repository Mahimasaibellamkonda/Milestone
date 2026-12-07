import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="status">
      <p className="notfound">404</p>
      <p className="status__title">This page doesn’t exist</p>
      <p>The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn btn--primary">Go to shop</Link>
    </div>
  );
}
