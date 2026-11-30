import { Component } from 'react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default class Catalog extends Component {
  constructor(props) {
    super(props);
    this.state = { search: '', category: 'Todos', mounted: false };
  }

  componentDidMount() {
    this.setState({ mounted: true });
  }

  handleSearch = (event) => this.setState({ search: event.target.value });
  handleCategory = (event) => this.setState({ category: event.target.value });

  render() {
    const normalizedSearch = this.state.search.trim().toLowerCase();
    const categories = ['Todos', ...new Set(products.map((product) => product.category))];
    const visibleProducts = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = this.state.category === 'Todos' || product.category === this.state.category;
      return matchesSearch && matchesCategory;
    });

    return (
      <>
        <section className="hero-section">
          <div className="container hero-content">
            <span className="eyebrow">TECNOLOGÍA PARA TU DÍA A DÍA</span>
            <h1>Herramientas para<br /><span>hacer más.</span></h1>
            <p>Accesorios y periféricos para estudiar, trabajar y crear con comodidad.</p>
            <a href="#catalogo" className="btn btn-primary btn-lg">Explorar catálogo</a>
          </div>
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
        </section>

        <section className="container catalog-section" id="catalogo">
          <div className="section-heading d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3">
            <div>
              <span className="eyebrow text-primary">CATÁLOGO</span>
              <h2>Productos destacados</h2>
              <p>Explora el catálogo y agrega tus productos al carrito.</p>
            </div>
            <div className="catalog-filters">
              <input className="form-control" type="search" value={this.state.search} onChange={this.handleSearch} placeholder="Buscar producto" aria-label="Buscar producto" />
              <select className="form-select" value={this.state.category} onChange={this.handleCategory} aria-label="Filtrar por categoría">
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </div>
          </div>
          {!this.state.mounted ? <div className="py-5 text-center">Cargando catálogo...</div> : (
            <div className="row g-4">
              {/* map() crea una tarjeta dinámica por cada producto que cumple los filtros. */}
              {visibleProducts.map((product) => (
                <div className="col-sm-6 col-xl-3" key={product.id}>
                  <ProductCard product={product} onAddToCart={this.props.onAddToCart} />
                </div>
              ))}
              {visibleProducts.length === 0 && <div className="col-12"><div className="empty-state">No hay productos que coincidan con la búsqueda.</div></div>}
            </div>
          )}
        </section>
      </>
    );
  }
}