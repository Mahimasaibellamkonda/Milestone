import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, increase, decrease, remove, clear, total, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="status">
        <p className="status__title">Your cart is empty</p>
        <p>Looks like you haven’t added anything yet.</p>
        <Link to="/" className="btn btn--primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <section className="cart">
      <h1>Shopping cart <span className="muted">({count} {count === 1 ? 'item' : 'items'})</span></h1>
      <div className="cart__layout">
        <ul className="cart__list">
          {items.map((item) => (
            <li key={item.id} className="card cart-item">
              <Link to={`/product/${item.id}`} className="cart-item__img"><img src={item.image} alt={item.title} /></Link>
              <div className="cart-item__info">
                <Link to={`/product/${item.id}`} className="cart-item__title">{item.title}</Link>
                <p className="muted">${item.price.toFixed(2)} each</p>
                <div className="qty" role="group" aria-label={`Quantity for ${item.title}`}>
                  <button onClick={() => decrease(item.id)} aria-label="Decrease quantity" disabled={item.qty === 1}>−</button>
                  <span aria-live="polite">{item.qty}</span>
                  <button onClick={() => increase(item.id)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="cart-item__side">
                <strong className="price">${(item.price * item.qty).toFixed(2)}</strong>
                <button className="link-danger" onClick={() => remove(item.id)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="card summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <div className="summary__row"><span>Items ({count})</span><span>${total.toFixed(2)}</span></div>
          <div className="summary__row summary__row--total"><span>Grand total</span><span>${total.toFixed(2)}</span></div>
          <Link to="/" className="btn btn--ghost btn--block">Continue Shopping</Link>
          <button className="btn btn--danger btn--block" onClick={clear}>Clear cart</button>
        </aside>
      </div>
    </section>
  );
}
