import LoginModule from '../login/LoginModule.jsx';

export const API_BASE_URL = 'http://localhost:3001';

export const endpoints = {
  login: { url: '/api/auth/login', method: 'POST' },
  register: { url: '/api/auth/register', method: 'POST' },
};

export const routes = [
  {
    path: '/login',
    component: LoginModule,
    label: 'Autenticación',
  },
];

export const defaultRoute = '/login';
