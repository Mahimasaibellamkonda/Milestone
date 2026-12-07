import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import Rating from './Rating.jsx';

export default function ProductCard({ product }) {
  const { id, title, price, image, category, rating } = product;
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="card product">
      <Link to={`/product/${id}`} className="product__media">
        <img src={image} alt={title} loading="lazy" />
      </Link>
      <div className="product__body">
        <p className="product__category">{category}</p>
        <h3 className="product__title"><Link to={`/product/${id}`}>{title}</Link></h3>
        <Rating rate={rating?.rate} count={rating?.count} />
        <div className="product__footer">
          <span className="price">${price.toFixed(2)}</span>
          <button className={`btn ${added ? 'btn--success' : 'btn--primary'}`} onClick={handleAdd}>
            {added ? 'Added' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
