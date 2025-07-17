import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PaginaInicial.css';

const PaginaInicial = () => {
  const [showScroll, setShowScroll] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      try {
        const parsedUserData = JSON.parse(userData);
        if (parsedUserData && parsedUserData.nome_user && parsedUserData.roleid && parsedUserData.user_id) {
          
        }
      } catch (error) {
        console.error('Erro ao ler dados do utilizador:', error);
      }
    }
  }, []);

  useEffect(() => {
    const checkScrollTop = () => {
      setShowScroll(window.scrollY > 100);
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  return (
    <div id="top" className="home-container">

      {/* Navbar */}
      <div className="navbar-wrapper">
        <div className="container-fluid d-flex justify-content-between align-items-center py-3 px-5">
          <div className="d-flex align-items-center">
            <img src="/assets/img/logo.png" alt="FinderJob logo" className="logo-img" />
          </div>
          <button
            className="btn btn-primary fw-bold"
            style={{ fontSize: '0.875rem', width: '124px', height: '45px' }}
            onClick={() => navigate('/login')}
          >
            Entrar
          </button>
        </div>
      </div>

      {/* Carrossel de imagens */}
      <div
        id="mainCarousel"
        className="carousel slide banner-carousel"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner banner-container">
          <div className="carousel-item active">
            <img src="https://viseunow.pt/eertenas/2024/10/IPV_Instituto_Politecnico_Viseu.jpg" className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src="https://apoiodi.estgv.ipv.pt/apoiodi/upload/fotografias/albuns/DiasAbertos2016/DSC_0470.JPG" className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src="https://dep.estgv.ipv.pt/departamentos/dgest/wp-content/uploads/sites/6/2016/06/foto-pag1-2.png" className="d-block w-100" alt="Slide 3" />
          </div>
        </div>
      </div>

      
      <div className="container my-5 px-4 text-start">
        <h2 className="fw-bold mb-4" style={{ fontSize: '2rem', color: '#3D5278' }}>
          Bem Vindo…
        </h2>
        <p className="mb-3" style={{ color: '#3D5278' }}>
          Plataforma de Gestão de Propostas de Emprego da ESTGV.
        </p>
        <p style={{ color: '#3D5278' }}>
          Se te encontras indeciso quanto ao teu futuro, estamos aqui para te ajudar a
          organizá-lo e a simplificar a tua procura de emprego.
        </p>
      </div>

      {/* Estatísticas */}
      <div className="container card-container my-4">
        <div className="row text-center">
          <div className="col-md-3 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <i className="bi bi-people-fill fs-2 mb-2"></i>
                <p className="mb-0 fw-bold">20 Mil Estudantes</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <i className="bi bi-briefcase-fill fs-2 mb-2"></i>
                <p className="mb-0 fw-bold">Cerca de 400 Empresas</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <i className="bi bi-folder2-open fs-2 mb-2"></i>
                <p className="mb-0 fw-bold">Cerca de 200 propostas</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <i className="bi bi-mortarboard-fill fs-2 mb-2"></i>
                <p className="mb-0 fw-bold">Cerca de 1319 alunos diplomados em 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-custom text-white">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center py-4">
          <div className="mb-3 mb-md-0">
            <img src="/assets/img/logopv.png" alt="Politécnico de Viseu" style={{ height: '65px' }} />
          </div>
          <div className="footer-text text-start text-white">
            <p className="mb-2">Plataforma de gestão de propostas de emprego da Estgv.</p>
            <p className="mb-2 fst-italic">
              Esta plataforma facilita a ligação entre estudantes e empresas, ajudando na procura de estágios e oportunidades de emprego.
            </p>
            <p className="mb-0 small">©FinderJob 2025</p>
          </div>
        </div>
      </footer>

      {/* Botão scroll-to-top */}
      {showScroll && (
        <a href="#top" className="scroll-to-top" aria-label="Voltar ao topo">
          <i className="bi bi-arrow-up-short"></i>
        </a>
      )}
    </div>
  );
};

export default PaginaInicial;
