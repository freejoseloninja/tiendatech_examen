import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="container page-section"><div className="empty-state"><span className="eyebrow text-primary">ERROR 404</span><h1>Página no encontrada</h1><Link className="btn btn-primary" to="/">Volver al inicio</Link></div></section>;
}