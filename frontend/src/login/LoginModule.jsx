import { useState } from 'react';
import viteLogo from '../assets/vite.svg';
import ThemeToggle from '../theme/ThemeToggle.jsx';
import Login from './Login.jsx';
import Register from './Register.jsx';

const TABS = { LOGIN: 'login', REGISTER: 'register' };

function LoginModule() {
  const [activeTab, setActiveTab] = useState(TABS.LOGIN);

  const isLogin = activeTab === TABS.LOGIN;

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 position-relative">
      <div className="position-absolute top-0 end-0 p-3">
        <ThemeToggle />
      </div>

      <div className="card shadow-lg p-4 auth-card" style={{ maxWidth: '460px', width: '100%' }}>
        <div className="text-center mb-3">
          <img src={viteLogo} alt="Logo" width="56" height="56" />
        </div>

        <h2 className="text-center mb-4 fw-semibold">
          {isLogin ? 'Bienvenido de vuelta' : 'Crear cuenta'}
        </h2>

        <ul className="nav nav-pills nav-fill mb-4">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${isLogin ? 'active' : ''}`}
              onClick={() => setActiveTab(TABS.LOGIN)}
            >
              Ingresar
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${!isLogin ? 'active' : ''}`}
              onClick={() => setActiveTab(TABS.REGISTER)}
            >
              Registrarme
            </button>
          </li>
        </ul>

        {isLogin ? <Login /> : <Register />}
      </div>
    </div>
  );
}

export default LoginModule;
