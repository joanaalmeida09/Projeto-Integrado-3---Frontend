import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Bootstrap e ícones
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Páginas
import PaginaInicial from './pages/PaginaInicial';
import Login from './pages/Login';

const App = () => {
  return (
    <Router>
      <MainRouter />
    </Router>
  );
};

const MainRouter = () => {
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  return (
    <>
      <PaginaInicial />
      {isLogin && <Login />}
    </>
  );
};

export default App;
