import { Component } from 'react';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Catalog from './pages/Catalog.jsx';
import CartPage from './pages/CartPage.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import ContactForm from './pages/ContactForm.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NotFound from './pages/NotFound.jsx';

const Router = window.cordova || window.location.protocol === 'file:' ? HashRouter : BrowserRouter;

export default class App extends Component {
  constructor(props) {
    super(props);
    let savedCart = [];
    try {
      savedCart = JSON.parse(localStorage.getItem('tienda-tech-cart') || '[]');
    } catch {
      savedCart = [];
    }
    this.state = { cart: Array.isArray(savedCart) ? savedCart : [] };
  }

  // Sincroniza el carrito con el almacenamiento local después de cada cambio.
  componentDidUpdate(_previousProps, previousState) {
    if (previousState.cart !== this.state.cart) {
      localStorage.setItem('tienda-tech-cart', JSON.stringify(this.state.cart));
    }
  }

  // El componente padre administra el carrito y expone esta acción mediante props.
  addToCart = (product) => {
    const existing = this.state.cart.find((item) => item.id === product.id);
    const nextCart = existing
      ? this.state.cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...this.state.cart, { ...product, quantity: 1 }];
    this.setState({ cart: nextCart });
  };

  removeFromCart = (productId) => {
    this.setState({ cart: this.state.cart.filter((item) => item.id !== productId) });
  };

  changeQuantity = (productId, quantity) => {
    if (quantity < 1) {
      this.removeFromCart(productId);
      return;
    }
    this.setState({
      cart: this.state.cart.map((item) => item.id === productId ? { ...item, quantity } : item)
    });
  };

  clearCart = () => this.setState({ cart: [] });

  render() {
    const cartCount = this.state.cart.reduce((total, item) => total + item.quantity, 0);
    return (
      <Router>
        <div className="app-shell">
          <Navbar cartCount={cartCount} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Catalog onAddToCart={this.addToCart} />} />
              <Route path="/productos/:productId" element={<ProductDetail onAddToCart={this.addToCart} />} />
              <Route path="/carrito" element={<CartPage cart={this.state.cart} onRemove={this.removeFromCart} onQuantityChange={this.changeQuantity} onClear={this.clearCart} />} />
              <Route path="/contacto" element={<ContactForm />} />
              <Route path="/login" element={<Login />} />
              <Route path="/panel" element={<Dashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <footer className="site-footer">
            <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
              <span>© {new Date().getFullYear()} Tienda Tech</span>
              <span>Proyecto académico · Programación de Componentes</span>
            </div>
          </footer>
        </div>
      </Router>
    );
  }
}