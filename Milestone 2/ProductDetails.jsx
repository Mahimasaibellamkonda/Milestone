import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { useCart } from '../context/CartContext.jsx';
import Rating from '../components/Rating.jsx';
import { Loader, ErrorMessage } from '../components/StatusMessage.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error, retry } = useFetch(`/products/${id}`);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (loading) return <Loader label="Loading product…" />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;
  if (!product) {
    return (
      <div className="status">
        <p className="status__title">Product not found</p>
        <Link to="/" className="btn btn--primary">Back to shop</Link>
      </div>
    );
  }

  const handleAdd = () => { addToCart(product); setAdded(true); setTimeout(() => setAdded(false), 1200); };

  return (
    <article className="details">
      <Link to="/" className="back">← Back to shop</Link>
      <div className="details__layout">
        <div className="card details__media"><img src={product.image} alt={product.title} /></div>
        <div className="details__info">
          <p className="product__category">{product.category}</p>
          <h1>{product.title}</h1>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
          <p className="price price--lg">${product.price.toFixed(2)}</p>
          <p className="details__desc">{product.description}</p>
          <button className={`btn btn--lg ${added ? 'btn--success' : 'btn--primary'}`} onClick={handleAdd}>
            {added ? 'Added to cart' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
