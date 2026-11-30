import { useState } from 'react';
import { Link } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, isFirebaseConfigured, storage } from '../firebase/config.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [file, setFile] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleUpload(event) {
    event.preventDefault();
    if (!storage || !user || !file) return;
    if (file.size >= 5 * 1024 * 1024) {
      setFeedback('El archivo debe pesar menos de 5 MB.');
      return;
    }
    setBusy(true);
    setFeedback('');
    setDownloadUrl('');
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const fileRef = ref(storage, `uploads/${user.uid}/${Date.now()}-${safeName}`);
      const result = await uploadBytes(fileRef, file, { contentType: file.type || 'application/octet-stream' });
      const url = await getDownloadURL(result.ref);
      setDownloadUrl(url);
      setFeedback('Archivo almacenado correctamente en Firebase Storage.');
    } catch (error) {
      setFeedback(`No fue posible subir el archivo: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <section className="container page-section">Verificando sesión...</section>;
  if (!user) {
    return <section className="container page-section"><div className="empty-state"><h1>Acceso restringido</h1><p>Inicia sesión para acceder al panel y subir archivos.</p><Link to="/login" className="btn btn-primary">Ir al acceso</Link></div></section>;
  }

  return (
    <section className="container page-section dashboard-layout">
      <div className="dashboard-heading"><div><span className="eyebrow text-primary">PANEL PRIVADO</span><h1>Administración</h1><p>Sesión activa: {user.email}</p></div><button type="button" className="btn btn-outline-secondary" onClick={() => signOut(auth)}>Cerrar sesión</button></div>
      <div className="upload-panel"><div><h2>Firebase Storage</h2><p>Selecciona un archivo de hasta 5 MB. Quedará almacenado en una ruta asociada a tu usuario.</p></div><form onSubmit={handleUpload}><label htmlFor="storage-file" className="form-label">Archivo</label><input id="storage-file" type="file" className="form-control mb-3" onChange={(event) => setFile(event.target.files?.[0] || null)} /><button className="btn btn-primary" type="submit" disabled={!file || busy || !isFirebaseConfigured}>{busy ? 'Subiendo...' : 'Subir archivo'}</button></form>{feedback && <div className="alert alert-info mt-3 mb-0" role="status">{feedback}</div>}{downloadUrl && <a className="uploaded-link mt-3 d-inline-block" href={downloadUrl} target="_blank" rel="noreferrer">Abrir archivo almacenado</a>}</div>
    </section>
  );
}