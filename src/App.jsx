import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "bootstrap-icons/font/bootstrap-icons.css";

import PaginaInicial from "./pages/PaginaInicial";
import Login from "./pages/Login";

/* ========= Admin ========= */
import PaginaAdministrador from "./pages/admin/PaginaAdministrador";
import AdicionarProposta from "./pages/admin/AdicionarProposta";
import GestaoUtilizadores from "./pages/admin/GestaoUtilizadores";
import GestaoEmpresas from "./pages/admin/GestaoEmpresas";
import GestaoGestores from "./pages/admin/GestaoGestores";
import PedidosRemocao from "./pages/admin/PedidosRemocao";
import EditarProposta from "./pages/admin/EditarProposta";
import VerProposta from "./pages/admin/VerProposta";
import EditarPerfil from "./pages/admin/EditarPerfil";
import VerPerfilEmpresa from "./pages/admin/VerPerfilEmpresa";
import CriarEmpresa from "./pages/admin/CriarEmpresa";
import CriarAluno from "./pages/admin/CriarAluno";
import VerPerfilAluno from "./pages/admin/VerPerfilAluno";
import EditarEmpresa from "./pages/admin/EditarEmpresa";
import EditarAluno from "./pages/admin/EditarAluno";
import PropostasOcultas from "./pages/admin/PropostasOcultas";
import CriarGestor from "./pages/admin/CriarGestor";
import VerPerfilGestor from "./pages/admin/VerPerfilGestor";
import EditarGestor from "./pages/admin/EditarGestor";

/* ========= Estudante ========= */
import PaginaEstudante from "./pages/student/PaginaEstudante";
import VerPropostaEstudante from "./pages/student/verPropostaEstudante";
import PropostasFavoritas from "./pages/student/PropostasFavoritas";
import VerPerfilEstudante from "./pages/student/VerPerfilEstudante";

/* ========= Empresa ========= */
import PaginaCompany from "./pages/company/PaginaCompany";
import VerPropostaCompany from "./pages/company/VerPropostaCompany";
import PropostasDesativadas from "./pages/company/PropostasDesativadas";
import AdicionarPropostaCompany from "./pages/company/AdicionarPropostaCompany";
import EditarPropostaCompany from "./pages/company/EditarPropostaCompany";

/* ========= Gestor ========= */
import PaginaGestor from "./pages/gestor/PaginaGestor";
import GestaoEmpresasGestor from "./pages/gestor/GestaoEmpresasGestor";
import VerPropostaGestor from "./pages/gestor/VerPropostaGestor";
import PedidosRemocaoGestor from "./pages/gestor/PedidosRemocaoGestor";
import PropostasOcultasGestor from "./pages/gestor/PropostasOcultasGestor";
import EditarPropostaGestor from "./pages/gestor/EditarPropostaGestor";
/* ✅ NOVO */
import AdicionarPropostaGestor from "./pages/gestor/AdicionarPropostaGestor";

const App = () => {
  return (
    <Router>
      <MainRouter />
    </Router>
  );
};

const MainRouter = () => {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  return (
    <>
      <Routes>
        {/* Público / Landing */}
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/login" element={<PaginaInicial />} />

        {/* ===== Admin ===== */}
        <Route path="/admin" element={<PaginaAdministrador />} />
        <Route path="/adicionar-proposta" element={<AdicionarProposta />} />
        <Route path="/gestao-utilizadores" element={<GestaoUtilizadores />} />
        <Route path="/gestao-empresas" element={<GestaoEmpresas />} />
        <Route path="/gestao-gestores" element={<GestaoGestores />} />
        <Route path="/pedidos-remocao" element={<PedidosRemocao />} />
        <Route path="/editar-proposta/:id" element={<EditarProposta />} />
        <Route path="/proposta/:id" element={<VerProposta />} />
        <Route path="/verPerfil/:id" element={<VerPerfilAluno />} />
        <Route path="/editarPerfil/:id" element={<EditarPerfil />} />
        <Route path="/verPerfilEmpresa/:id" element={<VerPerfilEmpresa />} />
        <Route path="/criar-aluno" element={<CriarAluno />} />
        <Route path="/criar-empresa" element={<CriarEmpresa />} />
        <Route path="/editarPerfilEmpresa/:id" element={<EditarEmpresa />} />
        <Route path="/editarPerfilAluno/:id" element={<EditarAluno />} />
        <Route path="/propostas-ocultas" element={<PropostasOcultas />} />
        <Route path="/criar-gestor" element={<CriarGestor />} />
        <Route path="/verGestor/:id" element={<VerPerfilGestor />} />
        <Route path="/editarGestor/:id" element={<EditarGestor />} />

        {/* ===== Estudante ===== */}
        <Route path="/estudante" element={<PaginaEstudante />} />
        <Route path="/proposta-estudante/:id" element={<VerPropostaEstudante />} />
        <Route path="/favoritos" element={<PropostasFavoritas />} />
        <Route path="/verPerfilEstudante" element={<VerPerfilEstudante />} />

        {/* ===== Empresa ===== */}
        <Route path="/empresa" element={<PaginaCompany />} />
        <Route path="/ver-proposta-company/:id" element={<VerPropostaCompany />} />
        <Route path="/propostas-desativadas" element={<PropostasDesativadas />} />
        <Route path="/empresa/adicionar-proposta" element={<AdicionarPropostaCompany />} />
        <Route path="/empresa/editar-proposta/:id" element={<EditarPropostaCompany />} />

        {/* ===== Gestor ===== */}
        <Route path="/gestor" element={<PaginaGestor />} />
        <Route path="/gestor/gestao-empresas" element={<GestaoEmpresasGestor />} />
        <Route path="/gestor/proposta/:id" element={<VerPropostaGestor />} />
        <Route path="/gestor/editar-proposta/:id" element={<EditarPropostaGestor />} />
        <Route path="/gestor/pedidos-remocao" element={<PedidosRemocaoGestor />} />
        <Route path="/gestor/propostas-ocultas" element={<PropostasOcultasGestor />} />
        {/* ✅ NOVO: Adicionar Proposta (Gestor) */}
        <Route path="/gestor/adicionar-proposta" element={<AdicionarPropostaGestor />} />
      </Routes>

      {/* Modal de Login apenas em /login */}
      {isLogin && <Login />}
    </>
  );
};

export default App;
