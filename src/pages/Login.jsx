import { useReducer, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import SimpleReactValidator from 'simple-react-validator';
import { auth, db, isFirebaseConfigured } from '../firebase/config.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Fuerza el re-render para mostrar los mensajes de validación
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  // Validador (simple-react-validator) con mensajes en español
  const validator = useRef(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate },
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'Debe tener al menos :min caracteres.',
      },
    })
  ).current;

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback('');

    // Validación del formulario antes de llamar a Firebase
    if (!validator.allValid()) {
      validator.showMessages();
      forceUpdate();
      return;
    }

    if (!auth) {
      setFeedback('Configura Firebase en el archivo .env antes de usar la autenticación.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        // Guarda el perfil del usuario en Firestore (colección "usuarios")
        await setDoc(doc(db, 'usuarios', cred.user.uid), {
          uid: cred.user.uid,
          nombre: nombre.trim(),
          correo: cred.user.email,
          fechaRegistro: serverTimestamp(),
        });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      navigate('/panel');
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setBusy(false);
    }
  }

  function changeMode(newMode) {
    setMode(newMode);
    setFeedback('');
    validator.hideMessages();
    forceUpdate();
  }

  if (user) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Sesión iniciada</h1>
          <p>{user.email}</p>
          <Link to="/panel" className="btn btn-primary">Ir al panel</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section auth-layout">
      <div className="auth-intro">
        <span className="eyebrow text-primary">CUENTA</span>
        <h1>Accede al panel.</h1>
        <p>Firebase Authentication administra el registro y el inicio de sesión mediante correo y contraseña.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'selected' : ''} type="button" onClick={() => changeMode('login')}>
            Iniciar sesión
          </button>
          <button className={mode === 'register' ? 'selected' : ''} type="button" onClick={() => changeMode('register')}>
            Crear cuenta
          </button>
        </div>

        {mode === 'register' && (
          <div className="mb-3">
            <label className="form-label" htmlFor="auth-nombre">Nombre</label>
            <input
              className="form-control"
              id="auth-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onBlur={() => validator.showMessageFor('nombre')}
            />
            <div className="text-danger small">
              {validator.message('nombre', nombre, 'required|min:2')}
            </div>
          </div>
        )}

        <div className="mb-3">
          <label className="form-label" htmlFor="auth-email">Correo electrónico</label>
          <input
            className="form-control"
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => validator.showMessageFor('correo')}
          />
          <div className="text-danger small">
            {validator.message('correo', email, 'required|email')}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="auth-password">Contraseña</label>
          <input
            className="form-control"
            id="auth-password"
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => validator.showMessageFor('contraseña')}
          />
          <div className="text-danger small">
            {validator.message('contraseña', password, 'required|min:6')}
          </div>
        </div>

        <button className="btn btn-primary btn-lg w-100" disabled={busy}>
          {busy ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
        </button>
        {feedback && <div className="alert alert-warning mt-3 mb-0" role="alert">{feedback}</div>}
        {!isFirebaseConfigured && (
          <p className="config-hint mt-3 mb-0">La interfaz está lista, pero debes conectar tu proyecto Firebase para habilitar esta función.</p>
        )}
      </form>
    </section>
  );
}