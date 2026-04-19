import { useState } from 'react';
import { API_BASE_URL, endpoints } from '../routes/routesConfig.js';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setStatus({ loading: false, error: 'Las contraseñas no coinciden', success: '' });
      return;
    }

    setStatus({ loading: true, error: '', success: '' });

    try {
      const res = await fetch(`${API_BASE_URL}${endpoints.register.url}`, {
        method: endpoints.register.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      if (!res.ok) throw new Error('No se pudo registrar el usuario');

      const data = await res.json();
      setStatus({ loading: false, error: '', success: 'Registro exitoso' });
      console.log('Register data:', data);
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="register-name" className="form-label">Nombre</label>
        <input
          id="register-name"
          type="text"
          name="name"
          className="form-control"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="register-email" className="form-label">Email</label>
        <input
          id="register-email"
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="register-password" className="form-label">Contraseña</label>
        <input
          id="register-password"
          type="password"
          name="password"
          className="form-control"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="register-confirm" className="form-label">Confirmar contraseña</label>
        <input
          id="register-confirm"
          type="password"
          name="confirmPassword"
          className="form-control"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          minLength={6}
        />
      </div>

      {status.error && <div className="alert alert-danger py-2">{status.error}</div>}
      {status.success && <div className="alert alert-success py-2">{status.success}</div>}

      <button type="submit" className="btn btn-success w-100" disabled={status.loading}>
        {status.loading ? 'Registrando...' : 'Registrarme'}
      </button>
    </form>
  );
}

export default Register;
