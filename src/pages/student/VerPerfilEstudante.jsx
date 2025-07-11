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

  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState({
    nomeCompleto: "",
    idade: "",
    email: "",
    contacto: "",
    curso: "",
    removeProfilePic: false,
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Fetch student data
  useEffect(() => {
    const fetchEstudante = async () => {
      try {
        if (!id) {
          console.error("ID do estudante não encontrado");
          return;
        }

        console.log("ID do estudante:", id);
        const response = await axios.get(`http://localhost:8000/users/${id}`);
        const estudanteData = response.data;

        setNomeCompleto(estudanteData.nome_user || "");
        setIdade(estudanteData.Idade || "");
        setEmail(estudanteData.email || "");
        setContacto(estudanteData.contacto || "");
        console.log("Profile picture:", estudanteData);
        setProfilePic(estudanteData.profile_pic || "");

        console.log("Dados do estudante:", estudanteData);

        // Set edit data
        setEditData({
          nomeCompleto: estudanteData.nome_user || "",
          idade: estudanteData.Idade || "",
          email: estudanteData.email || "",
          contacto: estudanteData.contacto || "",
          curso: "",
          removeProfilePic: false,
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

    fetchEstudante();
  }, [id]);

  // Fetch courses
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

  // Fetch student's course
  useEffect(() => {
    const fetchCurso = async () => {
      try {
        if (!id) return;

        const response = await axios.get(`http://localhost:8000/aluno_curso`);
        const numberID = parseInt(id, 10);
        const alunoCurso = response.data.find((ac) => ac.user_id === numberID);

        console.log("Curso do aluno:", alunoCurso);

        if (alunoCurso) {
          setCurso(alunoCurso.id_curso);
          setEditData((prev) => ({ ...prev, curso: alunoCurso.id_curso }));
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

    fetchCurso();
  }, [id]);

  // Handle profile removal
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
        const response = await axios.post("http://localhost:8000/remocao_estudante/", {
          USER_ID: userId,
          VALIDACAO_REMOCAO: false
        });

        if (response.status === 201) {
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

  // Function to get course name by ID
  const getCursoNome = (cursoId) => {
    const cursoEncontrado = cursos.find((c) => c.id_curso === cursoId);
    return cursoEncontrado ? cursoEncontrado.nome_curso : "";
  };

  // Handle edit mode toggle
  const handleEditClick = () => {
    setIsEditMode(true);
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setIsEditMode(false);
    // Reset edit data to original values
    setEditData({
      nomeCompleto: nomeCompleto,
      idade: idade,
      email: email,
      contacto: contacto,
      curso: curso,
      removeProfilePic: false,
    });
    // Reset profile picture states
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
    validateField(field, value);
  };

  // Handle file selection
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "Por favor, selecione apenas arquivos de imagem.",
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire({
          icon: "error",
          title: "Erro",
          text: "O arquivo deve ter no máximo 5MB.",
        });
        return;
      }

      setSelectedFile(file);
      setEditData(prev => ({ ...prev, removeProfilePic: false }));

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle remove profile picture
  const handleRemoveProfilePicture = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    
    // If we're removing an existing profile picture, mark it for deletion
    if (profile_pic && !selectedFile) {
      setEditData(prev => ({ ...prev, removeProfilePic: true }));
    }
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Handle save changes
  const handleSaveChanges = async () => {
    try {
      // Validate required fields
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

      // Handle profile picture removal
      if (editData.removeProfilePic) {
        profilePicFilename = "";
      }
      // Upload new profile picture if selected
      else if (selectedFile) {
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

        console.log("Upload response:", uploadResponse.data);
        profilePicFilename = uploadResponse.data.file.filename;
        console.log("Profile picture filename:", profilePicFilename);
      }

      const updateUserResponse = await axios.put(
        `http://localhost:8000/users/${id}`,
        {
          nome_user: editData.nomeCompleto,
          Idade: editData.idade,
          email: editData.email,
          Contacto: editData.contacto,
          profile_pic: profilePicFilename,
        }
      );

      console.log("User update response:", updateUserResponse.data);

      // Update course if changed
      if (editData.curso !== curso) {
        try {
          await axios.delete(`http://localhost:8000/aluno_curso/${id}`);
        } catch (deleteError) {
          if (deleteError.response?.status !== 404) {
            console.error("Erro inesperado ao remover curso:", deleteError);
            throw deleteError;
          }
        }

        // Then add new course association if a course is selected
        if (editData.curso) {
          await axios.post(`http://localhost:8000/aluno_curso/`, {
            ID_CURSO: editData.curso,
            id_user: parseInt(id, 10),
          });
        }
      }

      // Update local state - this will immediately show the new image
      setNomeCompleto(editData.nomeCompleto);
      setIdade(editData.idade);
      setEmail(editData.email);
      setContacto(editData.contacto);
      setCurso(editData.curso);
      setProfilePic(profilePicFilename);

      // Reset edit states
      setIsEditMode(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      setIsUploading(false);

      Swal.fire({
        icon: "success",
        title: "Sucesso",
        text: "Perfil atualizado com sucesso!",
      });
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

  const hasValidationErrors = () => {
    return Object.values(errors).some((e) => e !== "");
  };

  // Don't render if no user ID is available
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
        {/* Profile content */}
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
                {/* Show preview if available (during edit), otherwise show current profile pic */}
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Preview da Foto de Perfil"
                    className="perfil-foto"
                  />
                ) : editData.removeProfilePic ? (
                  <img
                    src={"https://openclipart.org/image/800px/346569"}
                    alt="Foto de Perfil Padrão"
                    className="perfil-foto"
                  />
                ) : profile_pic !== "" ? (
                  <img
                    src={`http://localhost:8000/uploads/${profile_pic}`}
                    alt="Foto de Perfil"
                    className="perfil-foto"
                  />
                ) : (
                  <img
                    src={"https://openclipart.org/image/800px/346569"}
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
                    <label
                      htmlFor="profile-pic-input"
                      className="profile-btn upload-btn"
                    >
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
              <p className="funcao">Estudante</p>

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
                      onChange={(e) => handleInputChange("idade", e.target.value)}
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
                      onChange={(e) => handleInputChange("email", e.target.value)}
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
                      handleInputChange("curso", parseInt(e.target.value) || "")
                    }
                    className="edit-input"
                  >
                    <option value="">Selecione um curso</option>
                    {cursos.map((cursoOption) => (
                      <option
                        key={cursoOption.id_curso}
                        value={cursoOption.id_curso}
                      >
                        {cursoOption.nome_curso}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p>{getCursoNome(curso)}</p>
                )}
              </div>

              <div className="info-linha">
                <strong>Função</strong>
                <p>Estudante</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualizarPerfil;