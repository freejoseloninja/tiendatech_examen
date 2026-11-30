import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductDetail({ onAddToCart }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <section className="container page-section"><div className="empty-state"><h1>Producto no encontrado</h1><Link to="/">Volver al catálogo</Link></div></section>;
  }

  return (
    <section className="container page-section">
      <Link to="/" className="back-link">← Volver al catálogo</Link>
      <div className="row g-5 align-items-center mt-1">
        <div className="col-md-6"><div className="detail-image-wrap"><img src={product.image} alt={product.name} className="detail-image" /></div></div>
        <div className="col-md-6">
          <span className="product-category">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">{formatCurrency(product.price)}</div>
          <p className="stock-label">Disponibles: {product.stock} unidades</p>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => onAddToCart(product)}>Agregar al carrito</button>
        </div>
      </div>
    </section>
  );
}