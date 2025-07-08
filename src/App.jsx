import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

// Bootstrap e ícones
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Páginas
import PaginaInicial from './pages/PaginaInicial';
import Login from './pages/Login';
import PaginaAdministrador from './pages/PaginaAdministrador';
import AdicionarProposta from './pages/AdicionarProposta';
import GestaoUtilizadores from './pages/GestaoUtilizadores';
import GestaoEmpresas from './pages/GestaoEmpresas';
import GestaoGestores from './pages/GestaoGestores';
import PedidosRemocao from './pages/PedidosRemocao';
import EditarProposta from './pages/EditarProposta';
import VerPerfilAluno from './pages/VerPerfil';
import VisualizarPerfil from './pages/VisualizarPerfil';
import VerProposta from './pages/VerProposta'; 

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
      <Routes>
        {/* Página Inicial em / e /login */}
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/login" element={<PaginaInicial />} />

        {/* Página do Administrador */}
        <Route path="/admin" element={<PaginaAdministrador />} />

        {/* Página de Adicionar Proposta */}
        <Route path="/adicionar-proposta" element={<AdicionarProposta />} />

        {/* Gestão de Utilizadores */}
        <Route path="/gestao-utilizadores" element={<GestaoUtilizadores />} />

        {/* Gestão de Empresas */}
        <Route path="/gestao-empresas" element={<GestaoEmpresas />} />

        {/* Gestão de Gestores */}
        <Route path="/gestao-gestores" element={<GestaoGestores />} />

        {/* Pedidos de Remoção */}
        <Route path="/pedidos-remocao" element={<PedidosRemocao />} />

        {/* Editar Proposta */}
        <Route path="/editarProposta/:id" element={<EditarProposta />} />

        {/* Ver Perfil do Aluno */}
        <Route path="/verAluno" element={<VerPerfilAluno />} />

        {/* Ver Perfil com ID */}
        <Route path="/verPerfil/:id" element={<VisualizarPerfil />} />

        {/* Ver Proposta com ID */}
        <Route path="/proposta/:id" element={<VerProposta />} />
      </Routes>

      {/* Modal de Login apenas sobre /login */}
      {isLogin && <Login />}
    </>
  );
};

export default App;
