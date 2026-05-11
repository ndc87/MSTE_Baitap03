import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from 'react-router-dom';
import { Spin } from 'antd';

import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage    from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import App          from './App';
import './index.css';

// ─── AuthWrapper ─────────────────────────────────────────────────────────────
// Blocks rendering until localStorage rehydration is complete (appLoading)
const AuthWrapper = ({ children }) => {
  const { appLoading } = useAuth();

  if (appLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" tip="Loading..." />
      </div>
    );
  }

  return children;
};

// ─── Router Config ────────────────────────────────────────────────────────────
const router = createBrowserRouter([
  { path: '/',          element: <App /> },
  { path: '/login',     element: <LoginPage /> },
  { path: '/register',  element: <RegisterPage /> },
  { path: '*',          element: <Navigate to="/" replace /> },
]);

// ─── Root Render ──────────────────────────────────────────────────────────────
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <AuthWrapper>
        <RouterProvider router={router} />
      </AuthWrapper>
    </AuthProvider>
  </StrictMode>
);
