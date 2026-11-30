import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card h-100">
      <Link to={`/productos/${product.id}`} className="product-image-wrap" aria-label={`Ver ${product.name}`}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h2 className="product-title"><Link to={`/productos/${product.id}`}>{product.name}</Link></h2>
        <p className="product-description">{product.description}</p>
        <div className="product-card-bottom">
          <strong className="product-price">{formatCurrency(product.price)}</strong>
          {/* El hijo ejecuta el callback recibido por props para actualizar el estado del padre. */}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onAddToCart(product)} disabled={product.stock < 1}>Agregar</button>
        </div>
      </div>
    </article>
  );
}