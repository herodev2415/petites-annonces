import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./LoginRegister.css";

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: "", email: "", password: "", phone: "" }); // ⚡ ajouté phone
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await API.post("/auth/login", {
          email: form.email,
          password: form.password,
        });

        localStorage.setItem("token", res.data.token);
        navigate("/");
      } else {
        // ⚡ envoyer phone au backend
        await API.post("/auth/register", {
          username: form.username,
          email: form.email,
          password: form.password,
          phone: form.phone,
        });

        alert("Compte créé avec succès !");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Une erreur est survenue.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isLogin ? "Se connecter" : "Créer un compte"}</h2>

        <form onSubmit={handleSubmit} autoComplete="off">
          {!isLogin && (
            <>
              <input
                name="username"
                placeholder="Nom d'utilisateur"
                value={form.username}
                onChange={handleChange}
                required
                autoComplete="off"
              />

              <input
                name="phone"
                type="text"
                placeholder="Téléphone"
                value={form.phone}
                onChange={handleChange}
                required
                autoComplete="off"
              />
            </>
          )}

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="off"
          />

          <div className="password-wrapper">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit" className="btn-primary">
            {isLogin ? "Se connecter" : "S'inscrire"}
          </button>
        </form>

        <div className="switch">
          {isLogin ? "Pas encore de compte ?" : "Déjà inscrit ?"}{" "}
          <span className="switch-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Créer un compte" : "Se connecter"}
          </span>
        </div>
      </div>
    </div>
  );
}
