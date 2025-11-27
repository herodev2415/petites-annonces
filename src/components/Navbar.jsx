import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isLogged = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        Petites Annonces
      </div>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
          >
            Accueil
          </Link>
        </li>

        {isLogged && (
          <>
            <li>
              <Link
                to="/publish"
                className={location.pathname === "/publish" ? "active" : ""}
              >
                Publier
              </Link>
            </li>
            <li>
              <Link
                to="/my-ads"
                className={location.pathname === "/my-ads" ? "active" : ""}
              >
                Mes annonces
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className={location.pathname === "/profile" ? "active" : ""}
              >
                Profil
              </Link>
            </li>
          </>
        )}

        {!isLogged && (
          <li>
            <Link
              to="/login"
              className={location.pathname === "/login" ? "active" : ""}
            >
              Login / Register
            </Link>
          </li>
        )}

        {isLogged && (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
