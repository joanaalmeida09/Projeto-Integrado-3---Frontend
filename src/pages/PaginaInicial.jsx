import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PaginaInicial.css';

const PaginaInicial = () => {
  const [showScroll, setShowScroll] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 100) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  return (
    <div id="top" className="home-container">
      {/* Navbar fixa corretamente */}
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

      {/* Slider / Banner */}
      <div
        id="mainCarousel"
        className="carousel slide banner-carousel"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-inner banner-container">
          <div className="carousel-item active">
            <img
              src="https://i0.wp.com/gazetarural.com/wp-content/uploads/2024/07/ipviseu.jpg?resize=1536%2C1024&ssl=1"
              className="d-block w-100"
              alt="Slide 1"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://apoiodi.estgv.ipv.pt/apoiodi/upload/fotografias/albuns/DiasAbertos2016/DSC_0470.JPG"
              className="d-block w-100"
              alt="Slide 2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://www.estgv.ipv.pt/userfiles/Campus-Aeria.jpg"
              className="d-block w-100"
              alt="Slide 3"
            />
          </div>
        </div>

        <button
          className="carousel-control-prev custom-arrow"
          type="button"
          data-bs-target="#mainCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next custom-arrow"
          type="button"
          data-bs-target="#mainCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Próximo</span>
        </button>
      </div>

      {/* Mensagem de boas-vindas */}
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
            <p className="mb-2">
              Plataforma de gestão de propostas de emprego da Estgv.
            </p>
            <p className="mb-2 fst-italic">
              Esta plataforma facilita a ligação entre estudantes e empresas, ajudando na procura de estágios e oportunidades de emprego.
            </p>
            <p className="mb-0 small">©FinderJob 2025</p>
          </div>
        </div>
      </footer>

      {/* Botão para voltar ao topo (visível só ao fazer scroll) */}
      {showScroll && (
        <a href="#top" className="scroll-to-top" aria-label="Voltar ao topo">
          <i className="bi bi-arrow-up-short"></i>
        </a>
      )}
    </div>
  );
};

export default PaginaInicial;
