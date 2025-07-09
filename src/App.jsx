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
import PaginaAdministrador from './pages/admin/PaginaAdministrador';
import AdicionarProposta from './pages/admin/AdicionarProposta';
import GestaoUtilizadores from './pages/admin/GestaoUtilizadores';
import GestaoEmpresas from './pages/admin/GestaoEmpresas';
import GestaoGestores from './pages/admin/GestaoGestores';
import PedidosRemocao from './pages/admin/PedidosRemocao';
import EditarProposta from './pages/admin/EditarProposta';
import VerPerfilAluno from './pages/admin/VerPerfil';
import VisualizarPerfil from './pages/admin/VisualizarPerfil';
import VerProposta from './pages/admin/VerProposta'; 
import PaginaEstudante from './pages/student/PaginaEstudante';
import PaginaCompany from './pages/company/PaginaCompany';
import PaginaManager from './pages/manager/PaginaManager';
import VerPropostaEstudante from './pages/student/verPropostaEstudante';
import PropostasFavoritas from './pages/student/PropostasFavoritas';
import EditarPerfil from './pages/admin/EditarPerfil';
import VerPerfilEstudante from './pages/student/VerPerfilEstudante';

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
        <Route path="/editarPerfil/:id" element={<EditarPerfil />} />

        {/* Ver Proposta com ID */}
        <Route path="/proposta/:id" element={<VerProposta />} />

        <Route path="/estudante" element={<PaginaEstudante />} />
        <Route path="/empresa" element={<PaginaCompany />} />
        <Route path="/gestor" element={<PaginaManager />} />
        <Route path="/proposta-estudante/:id" element={<VerPropostaEstudante />} />
        <Route path="/favoritos" element={<PropostasFavoritas />} /> 

        
        <Route path='/verPerfilEstudante' element={<VerPerfilEstudante/>}/>


      </Routes>

      {/* Modal de Login apenas sobre /login */}
      {isLogin && <Login />}
    </>
  );
};

export default App;
