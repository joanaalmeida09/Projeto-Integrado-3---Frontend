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
import VerProposta from './pages/admin/VerProposta';
import PaginaEstudante from './pages/student/PaginaEstudante';
import PaginaCompany from './pages/company/PaginaCompany';
import PaginaManager from './pages/manager/PaginaManager';
import VerPropostaEstudante from './pages/student/verPropostaEstudante';
import PropostasFavoritas from './pages/student/PropostasFavoritas';
import EditarPerfil from './pages/admin/EditarPerfil';
import VerPerfilEstudante from './pages/student/VerPerfilEstudante';
import VerPerfilEmpresa from "./pages/admin/VerPerfilEmpresa";
import CriarEmpresa from "./pages/admin/CriarEmpresa";
import CriarAluno from "./pages/admin/CriarAluno";
import VerPerfilAluno from './pages/admin/VerPerfilAluno';
import EditarEmpresa from "./pages/admin/EditarEmpresa";
import EditarAluno from "./pages/admin/EditarAluno";
import VerPropostaCompany from "./pages/company/VerPropostaCompany";
import PropostasOcultas from './pages/admin/PropostasOcultas';
import CriarGestor from "./pages/admin/CriarGestor";
import VerPerfilGestor from "./pages/admin/VerPerfilGestor";
import EditarGestor from "./pages/admin/EditarGestor";
import PropostasDesativadas from "./pages/company/PropostasDesativadas";
import AdicionarPropostaCompany from "./pages/company/AdicionarPropostaCompany";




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
        <Route path="/editar-proposta/:id" element={<EditarProposta />} />

        {/* Ver Perfil do Aluno */}
        <Route path="/verPerfil/:id" element={<VerPerfilAluno />} />
        {/* Ver Perfil com ID */}
        <Route path="/editarPerfil/:id" element={<EditarPerfil />} />

        {/* Ver Proposta com ID */}
        <Route path="/proposta/:id" element={<VerProposta />} />

        <Route path="/estudante" element={<PaginaEstudante />} />
        <Route path="/empresa" element={<PaginaCompany />} />
        <Route path="/gestor" element={<PaginaManager />} />
        <Route path="/proposta-estudante/:id" element={<VerPropostaEstudante />} />
        <Route path="/favoritos" element={<PropostasFavoritas />} />


        <Route path='/verPerfilEstudante' element={<VerPerfilEstudante />} />
        <Route path="/verPerfilEmpresa/:id" element={<VerPerfilEmpresa />} />
        <Route path="/criar-aluno" element={<CriarAluno />} />
        <Route path="/criar-empresa" element={<CriarEmpresa />} />
        <Route path="/editarPerfilEmpresa/:id" element={<EditarEmpresa />} />
        <Route path="/editarPerfilAluno/:id" element={<EditarAluno />} />
        <Route path="/ver-proposta-company/:id" element={<VerPropostaCompany />} />
        <Route path="/propostas-ocultas" element={<PropostasOcultas />} />
        <Route path="/criar-gestor" element={<CriarGestor />} />
        <Route path="/verGestor/:id" element={<VerPerfilGestor />} />
        <Route path="/editarGestor/:id" element={<EditarGestor />} />
        <Route path="/propostas-desativadas" element={<PropostasDesativadas />} />
        <Route path="/empresa/adicionar-proposta" element={<AdicionarPropostaCompany />} />


      </Routes>

      {/* Modal de Login apenas sobre /login */}
      {isLogin && <Login />}
    </>
  );
};

export default App;
