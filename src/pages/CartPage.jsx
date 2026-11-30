import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function CartPage({ cart, onRemove, onQuantityChange, onClear }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return <section className="container page-section"><div className="empty-state"><div className="empty-icon">◇</div><h1>Tu carrito está vacío</h1><p>Agrega productos desde el catálogo para verlos aquí.</p><Link to="/" className="btn btn-primary">Ir al catálogo</Link></div></section>;
  }

  return (
    <section className="container page-section">
      <div className="section-heading d-flex justify-content-between align-items-end gap-3">
        <div><span className="eyebrow text-primary">TU SELECCIÓN</span><h1>Carrito de compras</h1></div>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onClear}>Vaciar carrito</button>
      </div>
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info"><h2>{item.name}</h2><span>{formatCurrency(item.price)}</span></div>
                <div className="quantity-control">
                  <button type="button" aria-label={`Disminuir cantidad de ${item.name}`} onClick={() => onQuantityChange(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label={`Aumentar cantidad de ${item.name}`} onClick={() => onQuantityChange(item.id, item.quantity + 1)}>+</button>
                </div>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
                <button type="button" className="remove-button" onClick={() => onRemove(item.id)} aria-label={`Eliminar ${item.name}`}>×</button>
              </article>
            ))}
          </div>
        </div>
        <div className="col-lg-4">
          <aside className="order-summary"><h2>Resumen</h2><div className="summary-line"><span>Productos</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div><div className="summary-line"><span>Despacho</span><span>Por coordinar</span></div><div className="summary-total"><span>Total</span><strong>{formatCurrency(total)}</strong></div><Link to="/contacto" className="btn btn-primary w-100 mt-3">Solicitar información</Link><p className="summary-note">Este proyecto es una demostración académica; no procesa pagos.</p></aside>
        </div>
      </div>
    </section>
  );
}