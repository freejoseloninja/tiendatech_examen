import { Component } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config.js';

export default class ContactForm extends Component {
  constructor(props) {
    super(props);
    this.state = { nombre: '', correo: '', mensaje: '', status: 'idle', feedback: '' };
    this.validator = new SimpleReactValidator({
      autoForceUpdate: this,
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'El campo debe tener al menos :min caracteres.'
      }
    });
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  handleSubmit = async (event) => {
    event.preventDefault();
    if (!this.validator.allValid()) {
      this.validator.showMessages();
      this.forceUpdate();
      return;
    }
    if (!db) {
      this.setState({ status: 'error', feedback: 'Firebase no está configurado. Completa el archivo .env y vuelve a iniciar la aplicación.' });
      return;
    }
    this.setState({ status: 'saving', feedback: '' });
    try {
      // Firestore registra la consulta y asigna la fecha desde el servidor.
      await addDoc(collection(db, 'consultas'), {
        nombre: this.state.nombre.trim(),
        correo: this.state.correo.trim(),
        mensaje: this.state.mensaje.trim(),
        createdAt: serverTimestamp()
      });
      this.setState({ nombre: '', correo: '', mensaje: '', status: 'success', feedback: 'Tu consulta se guardó correctamente en Firestore.' });
      this.validator.hideMessages();
    } catch (error) {
      this.setState({ status: 'error', feedback: `No fue posible guardar la consulta: ${error.message}` });
    }
  };

  render() {
    return (
      <section className="container page-section contact-layout">
        <div className="contact-intro"><span className="eyebrow text-primary">CONTACTO</span><h1>Conversemos.</h1><p>Completa el formulario. Los datos se validan antes de enviarse y se guardan en Cloud Firestore cuando Firebase está configurado.</p><div className="contact-note"><strong>Integración cloud</strong><span>React · Simple React Validator · Firebase Firestore</span></div></div>
        <form className="contact-form" onSubmit={this.handleSubmit} noValidate>
          <div className="mb-3"><label htmlFor="nombre" className="form-label">Nombre</label><input id="nombre" name="nombre" className="form-control" value={this.state.nombre} onChange={this.handleChange} onBlur={() => this.validator.showMessageFor('nombre')} />{this.validator.message('nombre', this.state.nombre, 'required|min:2')}</div>
          <div className="mb-3"><label htmlFor="correo" className="form-label">Correo electrónico</label><input id="correo" name="correo" type="email" className="form-control" value={this.state.correo} onChange={this.handleChange} onBlur={() => this.validator.showMessageFor('correo')} />{this.validator.message('correo', this.state.correo, 'required|email')}</div>
          <div className="mb-3"><label htmlFor="mensaje" className="form-label">Mensaje</label><textarea id="mensaje" name="mensaje" rows="5" className="form-control" value={this.state.mensaje} onChange={this.handleChange} onBlur={() => this.validator.showMessageFor('mensaje')} />{this.validator.message('mensaje', this.state.mensaje, 'required|min:10')}</div>
          <button className="btn btn-primary btn-lg w-100" type="submit" disabled={this.state.status === 'saving'}>{this.state.status === 'saving' ? 'Guardando...' : 'Enviar consulta'}</button>
          {this.state.feedback && <div className={`alert mt-3 mb-0 ${this.state.status === 'success' ? 'alert-success' : 'alert-warning'}`} role="status">{this.state.feedback}</div>}
          {!isFirebaseConfigured && <p className="config-hint mt-3 mb-0">La validación funciona ahora. Para guardar en la nube, configura las credenciales Firebase en .env.</p>}
        </form>
      </section>
    );
  }
}