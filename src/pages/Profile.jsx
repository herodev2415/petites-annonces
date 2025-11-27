import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editedUser, setEditedUser] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profilePic, setProfilePic] = useState("/default-avatar.png");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) { navigate("/login"); return; }
      try {
        const res = await API.get("/auth/me", { headers: { Authorization: `Bearer ${token}` } });
        const userData = res.data;
        setUser(userData);
        setEditedUser({
          fullName: userData.username || "",
          email: userData.email || "",
          phone: userData.phone || "",
        });
        if (userData.profilePictureUrl) setProfilePic("http://localhost:5000" + userData.profilePictureUrl);
      } catch (err) {
        console.error("Erreur de chargement du profil:", err);
        setError("Impossible de charger le profil. Veuillez réessayer.");
      } finally { setIsLoading(false); }
    };
    fetchProfile();
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    setIsLoading(true);
    const token = localStorage.getItem("token");
    try {
      const payload = {
        username: editedUser.fullName,
        email: editedUser.email,
        phone: editedUser.phone,
      };
      const res = await API.put("/auth/me", payload, { headers: { Authorization: `Bearer ${token}` } });
      setUser((prev) => ({ ...prev, ...res.data }));
      setIsEditing(false);
      alert("Profil mis à jour avec succès !");
    } catch (err) {
      console.error("Erreur de sauvegarde:", err);
      alert(`Erreur lors de la sauvegarde du profil: ${err.response?.data?.message || "Erreur réseau."}`);
    } finally { setIsLoading(false); }
  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePicture", file);

    setIsLoading(true);
    const token = localStorage.getItem("token");

    try {
      const newPicUrl = "http://localhost:5000" + (await API.post("/users/upload-picture", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      })).data.profilePictureUrl;
      setProfilePic(newPicUrl);
      setUser((prev) => ({ ...prev, profilePictureUrl: newPicUrl }));
      alert("Photo de profil mise à jour !");
    } catch (err) {
      console.error("Erreur d'upload de photo:", err);
      alert("Impossible de téléverser la photo.");
    } finally { setIsLoading(false); }
  };

  const removePhoto = () => {
    setProfilePic("/default-avatar.png");
    setUser((prev) => ({ ...prev, profilePictureUrl: null }));
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedUser({
      fullName: user.username || "",
      email: user.email || "",
      phone: user.phone || "",
    });
  };

  if (isLoading) return <p>Chargement du profil...</p>;
  if (error) return <p>Erreur: {error}</p>;
  if (!user) return null;

  return (
    <div className="profile-page-container">
      <div className="profile-card">
        <div className="profile-pic-container">
          <input type="file" id="profilePicUpload" style={{ display: "none" }} accept="image/*" onChange={handleUploadPic} />
          <label htmlFor={isEditing ? "profilePicUpload" : undefined} style={{ cursor: isEditing ? "pointer" : "default" }}>
            <img src={profilePic || "/default-avatar.png"} alt="" className="profile-pic" />
          </label>
          {isEditing && <button onClick={removePhoto} className="remove-btn">Supprimer</button>}
        </div>

        <div className="profile-info">
          <div className="info-row">
            <span className="info-label">Nom complet :</span>
            {isEditing ? (
              <input type="text" name="fullName" value={editedUser.fullName} onChange={handleInputChange} className="edit-input" />
            ) : (
              <span className="info-value">{user.username}</span>
            )}
          </div>

          <div className="info-row">
            <span className="info-label">Email :</span>
            {isEditing ? (
              <input type="email" name="email" value={editedUser.email} onChange={handleInputChange} className="edit-input" />
            ) : (
              <span className="info-value">{user.email}</span>
            )}
          </div>

          <div className="info-row">
            <span className="info-label">Téléphone :</span>
            {isEditing ? (
              <input type="text" name="phone" value={editedUser.phone} onChange={handleInputChange} className="edit-input" />
            ) : (
              <span className="info-value">{user.phone}</span>
            )}
          </div>
        </div>

        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="main-edit-btn">Modifier le profil</button>
        ) : (
          <div className="edit-actions-header">
            <button onClick={handleSaveProfile} className="save-btn">Enregistrer</button>
            <button onClick={handleCancelEdit} className="cancel-btn">Annuler</button>
          </div>
        )}
      </div>
    </div>
  );
}
