import React, { useState, useEffect, useRef } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./verPerfilEstudante.css";
import axios from "axios";
import Swal from "sweetalert2";
import {
  FaUserCircle,
  FaEdit,
  FaSave,
  FaTimes,
  FaCamera,
  FaTrash,
} from "react-icons/fa";
import { CiLogout } from "react-icons/ci";
import SidebarEstudante from "./SidebarEstudante";
import Navbar from "../../components/navbar";

// 🔔 NOVO: criar notificação para o admin
import { createNotification } from "../../components/notificationsService";

const VisualizarPerfil = () => {
  const navigate = useNavigate();
  const userData = localStorage.getItem("userData");
  const id = userData ? JSON.parse(userData).user_id : null;

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [idade, setIdade] = useState("");
  const [email, setEmail] = useState("");
  const [contacto, setContacto] = useState("");
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);
  const [profile_pic, setProfilePic] = useState("");
  const fileInputRef = useRef(null);
  const [errors, setErrors] = useState({
    nomeCompleto: "",
    idade: "",
    email: "",
    contacto: "",
  });

  // 🔵 novos estados
  const [perfilVisivel, setPerfilVisivel] = useState(true);
  const [competencias, setCompetencias] = useState([]); // [{id, nome}]
  const [statusAluno, setStatusAluno] = useState("ALUNO"); // 'ALUNO' | 'EX_ALUNO'

  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState({
    nomeCompleto: "",
    idade: "",
    email: "",
    contacto: "",
    curso: "",
    removeProfilePic: false,
    statusAluno: "ALUNO",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // -- fetch do utilizador
  useEffect(() => {
    const fetchEstudante = async () => {
      try {
        if (!id) return;

        const response = await axios.get(`http://localhost:8000/users/${id}`);
        const estudanteData = response.data;

        setNomeCompleto(estudanteData.nome_user || "");
        setIdade(estudanteData.Idade || "");
        setEmail(estudanteData.email || "");
        setContacto(estudanteData.contacto || "");
        setProfilePic(estudanteData.profile_pic || "");
        setPerfilVisivel(Boolean(estudanteData.perfil_visivel));
        setStatusAluno(estudanteData.status_aluno || "ALUNO");

        setEditData({
          nomeCompleto: estudanteData.nome_user || "",
          idade: estudanteData.Idade || "",
          email: estudanteData.email || "",
          contacto: estudanteData.contacto || "",
          curso: "",
          removeProfilePic: false,
          statusAluno: estudanteData.status_aluno || "ALUNO",
        });
      } catch (error) {
        console.error("Erro ao buscar estudante:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar os dados do estudante.",
        });
      }
    };

    if (id) fetchEstudante();
  }, [id]);

  // -- fetch de cursos
  useEffect(() => {
    const fetchCursos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/cursos");
        setCursos(response.data);
      } catch (error) {
        console.error("Erro ao buscar cursos:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar os cursos.",
        });
      }
    };

    fetchCursos();
  }, []);

  // -- fetch curso do aluno (robusto a chaves diferentes)
  useEffect(() => {
    const fetchCurso = async () => {
      try {
        if (!id) return;

        const response = await axios.get(`http://localhost:8000/aluno_curso`);
        const numberID = Number(id);
        const alunoCurso = (response.data || []).find((ac) => {
          const uid = Number(ac.user_id ?? ac.id_user ?? ac.USER_ID ?? ac.ID_USER);
          return uid === numberID;
        });

        if (alunoCurso) {
          const courseId = Number(alunoCurso.id_curso ?? alunoCurso.ID_CURSO);
          setCurso(courseId);
          setEditData((prev) => ({ ...prev, curso: courseId }));
        } else {
          setCurso("");
          setEditData((prev) => ({ ...prev, curso: "" }));
        }
      } catch (error) {
        console.error("Erro ao buscar curso do aluno:", error);
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Não foi possível carregar o curso do aluno.",
        });
      }
    };

    if (id) fetchCurso();
  }, [id]);

  // -- 🔵 fetch competências (IDs -> nomes)
  useEffect(() => {
    const fetchCompetencias = async () => {
      try {
        if (!id) return;

        // relações do aluno
        const rel = await axios.get(
          `http://localhost:8000/aluno_competencias/${id}/user`
        );
        const ids = [...new Set((rel.data || []).map((r) => r.ID_COMPETENCIA_SKILL))];

        if (!ids.length) {
          setCompetencias([]);
          return;
        }

        // todas as skills para mapear nomes
        const all = await axios.get(
          `http://localhost:8000/competencias_soft_skills`
        );
        const byId = new Map(
          (all.data || []).map((s) => [
            s.id_competencia_skill,
            s.nome_competencia_skill,
          ])
        );

        const result = ids.map((i) => ({
          id: i,
          nome: byId.get(i) || String(i),
        }));
        setCompetencias(result);
      } catch (e) {
        console.error("Erro ao buscar competências:", e);
        setCompetencias([]);
      }
    };

    fetchCompetencias();
  }, [id]);

  const handleRemoverPerfil = async (userId) => {
    try {
      const verificacao = await axios.get(
        `http://localhost:8000/remocao_estudante/`
      );
      const existeRemocao = verificacao.data.some(
        (remocao) => remocao.user_id === userId
      );

      if (existeRemocao) {
        Swal.fire({
          icon: "warning",
          title: "Aviso",
          text: "Já existe um pedido de remoção pendente para este perfil.",
        });
        return;
      } else {
        const response = await axios.post(
          "http://localhost:8000/remocao_estudante/",
          {
            USER_ID: userId,
            VALIDACAO_REMOCAO: false,
          }
        );

        if (response.status === 201) {
          // 🔔 NOVO: criar uma notificação para o admin (user_id = 1)
          try {
            await createNotification({
              userId: 1,
              title: "Pedido de remoção",
              description: `O aluno ${nomeCompleto || "Utilizador"} (ID: ${userId}) pediu remoção da plataforma.`,
              target: "PEDIDO_REMOCAO", // mapeia para 'alvo_notificacao' no backend
            });
          } catch (notifyErr) {
            console.error("Falha ao criar notificação para admin:", notifyErr);
            // não bloqueia o fluxo do utilizador
          }

          Swal.fire({
            icon: "success",
            title: "Sucesso",
            text: "Foi efetuado o pedido de remoção do perfil.",
          });
          navigate("/estudante");
        }
      }
    } catch (error) {
      console.error("Erro ao remover perfil:", error);
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível efetuar o pedido de remoção do perfil.",
      });
    }
  };

  const getCursoNome = (cursoId) => {
    // cursos pode vir com id_curso / ID_CURSO e nome_curso / NOME_CURSO
    const cursoEncontrado = (cursos || []).find((c) =>
      Number(c.id_curso ?? c.ID_CURSO) === Number(cursoId)
    );
    return cursoEncontrado ? (cursoEncontrado.nome_curso ?? cursoEncontrado.NOME_CURSO ?? "") : "";
  };

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);

    setEditData({
      nomeCompleto: nomeCompleto,
      idade: idade,
      email: email,
      contacto: contacto,
      curso: curso,
      removeProfilePic: false,
      statusAluno: statusAluno,
    });

    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
    validateField(field, value);
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Por favor, selecione apenas arquivos de imagem.",
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "O arquivo deve ter no máximo 5MB.",
        });
        return;
      }

      setSelectedFile(file);
      setEditData((prev) => ({ ...prev, removeProfilePic: false }));

      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveProfilePicture = () => {
    setSelectedFile(null);
    setPreviewUrl(null);

    if (profile_pic && !selectedFile) {
      setEditData((prev) => ({ ...prev, removeProfilePic: true }));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSaveChanges = async () => {
    try {
      if (!editData.nomeCompleto || !editData.email) {
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Nome completo e email são obrigatórios.",
        });
        return;
      }

      setIsUploading(true);

      let profilePicFilename = profile_pic;

      if (editData.removeProfilePic) {
        profilePicFilename = "";
      } else if (selectedFile) {
        const photoFormData = new FormData();
        photoFormData.append("image", selectedFile);

        const uploadResponse = await axios.post(
          "http://localhost:8000/upload/upload",
          photoFormData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        profilePicFilename = uploadResponse.data.file.filename;
      }

      await axios.put(`http://localhost:8000/users/${id}`, {
        nome_user: editData.nomeCompleto,
        Idade: editData.idade,
        email: editData.email,
        contacto: editData.contacto, // corrigido
        profile_pic: profilePicFilename,
        status_aluno: editData.statusAluno, // novo
      });

      // atualizar relação do curso
      if (editData.curso !== curso) {
        try {
          await axios.delete(`http://localhost:8000/aluno_curso/${id}`);
        } catch (deleteError) {
          if (deleteError.response?.status !== 404) {
            throw deleteError;
          }
        }

        if (editData.curso) {
          await axios.post(`http://localhost:8000/aluno_curso/`, {
            ID_CURSO: editData.curso,
            id_user: parseInt(id, 10),
          });
        }
      }

      setNomeCompleto(editData.nomeCompleto);
      setIdade(editData.idade);
      setEmail(editData.email);
      setContacto(editData.contacto);
      setCurso(editData.curso);
      setProfilePic(profilePicFilename);
      setStatusAluno(editData.statusAluno);

      setIsEditMode(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      setIsUploading(false);

      Swal.fire({
        icon: "success",
        title: "Sucesso",
        text: "Perfil atualizado com sucesso!",
      });

      // 👉 avisar a navbar para recarregar status/curso (sem refresh)
      window.dispatchEvent(new Event("alunoInfoUpdated"));
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      setIsUploading(false);
      Swal.fire({
        icon: "error",
        title: "Erro",
        text: "Não foi possível atualizar o perfil.",
      });
    }
  };

  const validateField = (field, value) => {
    let error = "";

    switch (field) {
      case "nomeCompleto":
        if (!/^[A-Za-zÀ-ÿ\s]+$/.test(value)) {
          error = "O nome deve conter apenas letras.";
        }
        break;
      case "idade":
        if (!/^\d+$/.test(value) || parseInt(value, 10) <= 0) {
          error = "A idade deve ser um número positivo.";
        }
        break;
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = "Email inválido.";
        }
        break;
      case "contacto":
        if (!/^[0-9]{9}$/.test(value) || !/^(9[1236]|2[1-9])/.test(value)) {
          error = "O contacto deve ter 9 dígitos e ser português.";
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const hasValidationErrors = () =>
    Object.values(errors).some((e) => e !== "");

  // 🔵 toggle visibilidade
  const toggleVisibilidade = async () => {
    try {
      const novo = !perfilVisivel;
      setPerfilVisivel(novo);
      await axios.put(
        `http://localhost:8000/users/${id}/visibilidade`,
        { visivel: novo }
      );
    } catch (e) {
      setPerfilVisivel((v) => !v);
      console.error("Erro a atualizar visibilidade", e);
    }
  };

  if (!id) {
    return (
      <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
        <Navbar />
        <div className="main-content full-height">
          <div className="perfil-container">
            <p>
              Erro: Usuário não encontrado. Por favor, faça login novamente.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page" style={{ backgroundColor: "#F6F7F9" }}>
      <Navbar />

      {/* Sidebar */}
      <SidebarEstudante />

      {/* Conteúdo principal */}
      <div className="main-content full-height">
        <div className="perfil-container">
          <div className="perfil-wrapper">
            <div className="perfil-lado-esquerdo">
              <button
                className="voltar-button"
                onClick={() => {
                  if (isEditMode) {
                    setIsEditMode(false);
                  } else {
                    navigate("/estudante");
                  }
                }}
              >
                <FiArrowLeft />
              </button>

              <div className="profile-picture-container">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Preview da Foto de Perfil"
                    className="perfil-foto"
                  />
                ) : editData.removeProfilePic ? (
                  <img src={""} alt="Foto de Perfil Padrão" className="perfil-foto" />
                ) : profile_pic !== "" ? (
                  <img
                    src={`http://localhost:8000/uploads/${profile_pic}`}
                    alt="Foto de Perfil"
                    className="perfil-foto"
                  />
                ) : (
                  <img
                    src={
                      "https://i.pinimg.com/736x/1a/a8/d7/1aa8d75f3498784bcd2617b3e3d1e0c4.jpg"
                    }
                    alt="Foto de Perfil Padrão"
                    className="perfil-foto"
                  />
                )}

                {isEditMode && (
                  <div className="profile-picture-controls">
                    <input
                      type="file"
                      id="profile-pic-input"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      style={{ display: "none" }}
                    />
                    <label htmlFor="profile-pic-input" className="profile-btn upload-btn">
                      <FaCamera className="icon" />
                      Alterar Foto
                    </label>
                    {(selectedFile || profile_pic || previewUrl) && (
                      <button
                        className="profile-btn remove-btn"
                        onClick={handleRemoveProfilePicture}
                        type="button"
                      >
                        <FaTrash className="icon" />
                        Remover Foto
                      </button>
                    )}
                  </div>
                )}
              </div>

              <h2 className="nome" id="nome">
                {isEditMode ? editData.nomeCompleto : nomeCompleto}
              </h2>
              <p className="funcao">{statusAluno === "EX_ALUNO" ? "Ex-aluno" : "Aluno"}</p>

              <div className="menu-buttons">
                <button className={`menu-btn ${!isEditMode ? "active" : ""}`}>
                  <span className="menu-icon">
                    <FaUserCircle className="icon" />
                  </span>
                  Informação Pessoal
                </button>
                {!isEditMode ? (
                  <button className="menu-btn" onClick={handleEditClick}>
                    <span className="menu-icon">
                      <FaEdit className="icon" />
                    </span>
                    Editar Perfil
                  </button>
                ) : (
                  <>
                    <button
                      className="menu-btn active"
                      onClick={handleSaveChanges}
                      disabled={isUploading}
                    >
                      <span className="menu-icon">
                        <FaSave className="icon" />
                      </span>
                      {isUploading ? "Guardando..." : "Guardar Alterações"}
                    </button>
                    <button
                      className="menu-btn"
                      onClick={handleCancelEdit}
                      disabled={isUploading}
                    >
                      <span className="menu-icon">
                        <FaTimes className="icon" />
                      </span>
                      Cancelar
                    </button>
                  </>
                )}
                <button
                  className="menu-btn"
                  onClick={() => {
                    handleRemoverPerfil(id);
                  }}
                >
                  <span className="menu-icon">
                    <CiLogout className="icon" />
                  </span>
                  Remover Perfil
                </button>
              </div>
            </div>

            <div className="perfil-lado-direito">
              <h2>{isEditMode ? "Editar Perfil" : "Informação Pessoal"}</h2>

              <div className="info-linha">
                <strong>Nome Completo</strong>
                {isEditMode ? (
                  <>
                    <input
                      type="text"
                      value={editData.nomeCompleto}
                      onChange={(e) =>
                        handleInputChange("nomeCompleto", e.target.value)
                      }
                      className="edit-input"
                      placeholder="Digite o nome completo"
                    />
                    {errors.nomeCompleto && (
                      <span className="input-error">{errors.nomeCompleto}</span>
                    )}
                  </>
                ) : (
                  <p>{nomeCompleto}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Idade</strong>
                {isEditMode ? (
                  <>
                    <input
                      type="number"
                      value={editData.idade}
                      onChange={(e) =>
                        handleInputChange("idade", e.target.value)
                      }
                      className="edit-input"
                      placeholder="Digite a idade"
                      min="16"
                      max="100"
                    />
                    {errors.idade && (
                      <span className="input-error">{errors.idade}</span>
                    )}
                  </>
                ) : (
                  <p>{idade}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Email</strong>
                {isEditMode ? (
                  <>
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="edit-input"
                      placeholder="Digite o email"
                    />
                    {errors.email && (
                      <span className="input-error">{errors.email}</span>
                    )}
                  </>
                ) : (
                  <p>{email}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Contacto</strong>
                {isEditMode ? (
                  <>
                    <input
                      type="text"
                      value={editData.contacto}
                      onChange={(e) =>
                        handleInputChange("contacto", e.target.value)
                      }
                      className="edit-input"
                      placeholder="Digite o contacto"
                    />
                    {errors.contacto && (
                      <span className="input-error">{errors.contacto}</span>
                    )}
                  </>
                ) : (
                  <p>{contacto}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Curso</strong>
                {isEditMode ? (
                  <select
                    value={editData.curso}
                    onChange={(e) =>
                      handleInputChange(
                        "curso",
                        parseInt(e.target.value) || ""
                      )
                    }
                    className="edit-input"
                  >
                    <option value="">Selecione um curso</option>
                    {cursos.map((cursoOption) => (
                      <option
                        key={cursoOption.id_curso ?? cursoOption.ID_CURSO}
                        value={cursoOption.id_curso ?? cursoOption.ID_CURSO}
                      >
                        {cursoOption.nome_curso ?? cursoOption.NOME_CURSO}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p>{getCursoNome(curso)}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Função</strong>
                {isEditMode ? (
                  <select
                    value={editData.statusAluno}
                    onChange={(e) => handleInputChange("statusAluno", e.target.value)}
                    className="edit-input"
                  >
                    <option value="ALUNO">Aluno</option>
                    <option value="EX_ALUNO">Ex-aluno</option>
                  </select>
                ) : (
                  <p>{statusAluno === "EX_ALUNO" ? "Ex-aluno" : "Aluno"}</p>
                )}
              </div>

              {/* 🔵 Competências */}
              <div className="info-linha">
                <strong>Competências</strong>
                {competencias.length ? (
                  <div className="chips">
                    {competencias.map((c) => (
                      <span key={c.id} className="chip-soft">
                        {c.nome}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="perfil-mudo">Sem competências adicionadas.</p>
                )}
              </div>

              {/* 🔵 Perfil Visível */}
              <div className="info-linha">
                <strong>Perfil Visível</strong>
                <div className="toggle-row">
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={perfilVisivel}
                      onChange={toggleVisibilidade}
                    />
                    <span className="slider" />
                  </label>
                  <span className="toggle-help">
                    O seu perfil vai ser visível para as empresas
                  </span>
                </div>
              </div>
              {/* fim visibilidade */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualizarPerfil;
