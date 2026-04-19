import { useState } from 'react';
import { API_BASE_URL, endpoints } from '../routes/routesConfig.js';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      const res = await fetch(`${API_BASE_URL}${endpoints.login.url}`, {
        method: endpoints.login.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Credenciales inválidas');

      const data = await res.json();
      setStatus({ loading: false, error: '', success: 'Ingreso exitoso' });
      console.log('Login data:', data);
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="login-email" className="form-label">Email</label>
        <input
          id="login-email"
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="login-password" className="form-label">Contraseña</label>
        <input
          id="login-password"
          type="password"
          name="password"
          className="form-control"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>

      {status.error && <div className="alert alert-danger py-2">{status.error}</div>}
      {status.success && <div className="alert alert-success py-2">{status.success}</div>}

      <button type="submit" className="btn btn-primary w-100" disabled={status.loading}>
        {status.loading ? 'Ingresando...' : 'Ingresar'}
      </button>
    </form>
  );
}

export default Login;
