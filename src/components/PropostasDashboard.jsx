import React, { useEffect, useState } from "react";
import axios from "axios";
import CountUp from "react-countup";
import "./DashboardCards.css";
import { FiBarChart2, FiUsers } from "react-icons/fi";

const PropostasDashboard = () => {
  const [stats, setStats] = useState({ total: 0, ativas: 0, ocultas: 0 });
  const [empresas, setEmpresas] = useState([]);
  const [students, setStudents] = useState(0);

  useEffect(() => {
    // ✅ Buscar estatísticas de propostas
    axios.get("http://localhost:8000/dashboard/propostas-stats")
      .then(res => {
        if (res.data) {
          setStats({
            total: res.data.total || 0,
            ativas: res.data.ativas || 0,
            ocultas: res.data.ocultas || 0,
          });
        }
      })
      .catch(err => console.error("❌ Erro ao buscar estatísticas de propostas:", err));

    // ✅ Buscar propostas por empresa
    axios.get("http://localhost:8000/dashboard/propostas-por-empresa")
      .then(res => setEmpresas(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error("❌ Erro ao buscar propostas por empresa:", err));

    // ✅ Buscar total de estudantes
    axios.get("http://localhost:8000/dashboard/students-count")
      .then(res => {
        if (res.data && typeof res.data.total !== "undefined") {
          setStudents(res.data.total);
        }
      })
      .catch(err => console.error("❌ Erro ao buscar total de estudantes:", err));
  }, []);

  return (
    <div className="dashboard-container">

      {/* ✅ Card Total de Propostas */}
      <div className="dashboard-card elegant-card">
        <div className="card-info">
          <span className="card-title">Total de Propostas</span>
          <h1 className="card-number">
            <CountUp end={parseInt(stats.total) || 0} duration={1.5} />
          </h1>
        </div>
        <FiBarChart2 className="card-icon" />
      </div>

      {/* ✅ Card Propostas Ativas vs Ocultas */}
      <div className="dashboard-card elegant-card">
        <div className="card-info">
          <span className="card-title">Propostas Ativas vs Ocultas</span>
          <div className="card-duo">
            <div className="duo-item">
              <span className="duo-label">Ativas</span>
              <span className="duo-value">
                <CountUp end={parseInt(stats.ativas) || 0} duration={1.5} />
              </span>
            </div>
            <div className="duo-item">
              <span className="duo-label">Ocultas</span>
              <span className="duo-value">
                <CountUp end={parseInt(stats.ocultas) || 0} duration={1.5} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Card Propostas Submetidas pelas Empresas */}
      <div className="dashboard-card elegant-card">
        <div className="card-info">
          <span className="card-title">Propostas Submetidas por Empresas</span>
          <h1 className="card-number">
            <CountUp 
              end={empresas.reduce((acc, e) => acc + (parseInt(e.total) || 0), 0)} 
              duration={1.5} 
            />
          </h1>
        </div>
        <FiUsers className="card-icon" />
      </div>

      {/* ✅ Card Total de Estudantes */}
      <div className="dashboard-card elegant-card">
        <div className="card-info">
          <span className="card-title">Total de Estudantes</span>
          <h1 className="card-number">
            <CountUp end={parseInt(students) || 0} duration={1.5} />
          </h1>
        </div>
        <FiUsers className="card-icon" />
      </div>

    </div>
  );
};

export default PropostasDashboard;
