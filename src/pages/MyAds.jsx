// src/pages/MyAds.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function MyAds() {
  const [myAds, setMyAds] = useState([]);
  const [selectedAd, setSelectedAd] = useState(null); 
  const [editingAd, setEditingAd] = useState(null);

  // Récupérer les annonces de l'utilisateur
  const fetchMyAds = async () => {
    try {
      const res = await API.get("/ads/my/ads", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setMyAds(res.data);
    } catch (err) {
      console.error(err);
    }
  };

    useEffect(() => {
    const fetchMyAds = async () => {
      try {
        const res = await API.get("/ads/my/ads", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setMyAds(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyAds();
  }, []);

  // Modifier une annonce
  const handleUpdateAd = async (updatedAd) => {
    try {
      const formData = new FormData();
      formData.append("title", updatedAd.title);
      formData.append("description", updatedAd.description);
      formData.append("price", updatedAd.price);
      formData.append("category", updatedAd.category);
      formData.append("status", updatedAd.status);

      if (updatedAd.newImages && updatedAd.newImages.length > 0) {
        updatedAd.newImages.forEach(img => formData.append("images", img));
      }

      await API.put(`/ads/${updatedAd.id}`, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      setEditingAd(null);
      setSelectedAd(null);
      fetchMyAds();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la modification !");
    }
  };

  // Supprimer une annonce
  const handleDeleteAd = async (adId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette annonce ?")) return;

    try {
      await API.delete(`/ads/${adId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setSelectedAd(null);
      fetchMyAds();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression !");
    }
  };

  // Gérer le changement de fichier
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setEditingAd({ ...editingAd, newImages: files });
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "20px auto", padding: "0 10px" }}>
      <h2>Mes annonces</h2>

      {myAds.length === 0 ? (
        <p>Vous n'avez pas encore publié d'annonces.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
          {myAds.map((ad) => (
            <div 
              key={ad.id}
              style={{
                position: "relative",
                cursor: "pointer",
                overflow: "hidden",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                height: "200px",
                background: "#f5f5f5"
              }}
              onClick={() => setSelectedAd(ad)}
            >
              {ad.images && ad.images.length > 0 && (
                <img
                  src={`http://localhost:5000/uploads/${ad.images[0]}`}
                  alt={ad.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}

              {/* Badge statut */}
              <div style={{
                position: "absolute",
                top: 5,
                left: 5,
                padding: "4px 8px",
                borderRadius: "5px",
                background: ad.status === "active" ? "green" : "red",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "12px"
              }}>
                {ad.status === "active" ? "Actif" : "Vendu"}
              </div>

              {/* Overlay titre + prix */}
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "10px",
                background: "rgba(0,0,0,0.5)",
                color: "#fff",
                textAlign: "center"
              }}>
                <strong>{ad.title}</strong><br />
                <span>{ad.price} Ar</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal détails annonce */}
      {selectedAd && !editingAd && (
        <Modal
          isOpen={!!selectedAd}
          onRequestClose={() => setSelectedAd(null)}
          style={{
            content: { maxWidth: "600px", margin: "auto", padding: "20px", borderRadius: "10px" },
            overlay: { backgroundColor: "rgba(0,0,0,0.5)" }
          }}
        >
          <h2>{selectedAd.title}</h2>
          <p>{selectedAd.description}</p>
          <p><strong>Prix :</strong> {selectedAd.price} Ar</p>
          <p><strong>Catégorie :</strong> {selectedAd.category}</p>
          <p><strong>Statut :</strong> {selectedAd.status}</p>

          {selectedAd.images && selectedAd.images.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
              {selectedAd.images.map((img, idx) => (
                <img
                  key={idx}
                  src={`http://localhost:5000/uploads/${img}`}
                  alt={`${selectedAd.title} ${idx}`}
                  style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "5px" }}
                />
              ))}
            </div>
          )}

          <div style={{ marginTop: "15px" }}>
            <button onClick={() => setEditingAd(selectedAd)} style={{ padding: "6px 12px" }}>
              Modifier
            </button>
            <button onClick={() => handleDeleteAd(selectedAd.id)} style={{ marginLeft: "10px", padding: "6px 12px", background: "red", color: "#fff" }}>
              Supprimer
            </button>
            <button onClick={() => setSelectedAd(null)} style={{ marginLeft: "10px", padding: "6px 12px" }}>
              Fermer
            </button>
          </div>
        </Modal>
      )}

      {/* Modal édition annonce */}
      {editingAd && (
        <Modal
          isOpen={!!editingAd}
          onRequestClose={() => setEditingAd(null)}
          style={{
            content: { maxWidth: "500px", margin: "auto", padding: "20px", borderRadius: "10px" },
            overlay: { backgroundColor: "rgba(0,0,0,0.5)" }
          }}
        >
          <h2>Modifier l'annonce</h2>
          <form onSubmit={(e) => { e.preventDefault(); handleUpdateAd(editingAd); }}>

            {/* Image principale */}
            <div style={{ marginBottom: "10px" }}>
              <strong>Image principale :</strong>
              {editingAd.newImages && editingAd.newImages.length > 0 ? (
                <img
                  src={URL.createObjectURL(editingAd.newImages[0])}
                  alt="Image modifiée"
                  style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "5px", display: "block", marginBottom: "10px" }}
                />
              ) : editingAd.images && editingAd.images.length > 0 ? (
                <img
                  src={`http://localhost:5000/uploads/${editingAd.images[0]}`}
                  alt="Image actuelle"
                  style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "5px", display: "block", marginBottom: "10px" }}
                />
              ) : null}

              <input type="file" multiple onChange={handleFileChange} />
            </div>

            <input 
              type="text" 
              value={editingAd.title} 
              onChange={(e) => setEditingAd({ ...editingAd, title: e.target.value })} 
              placeholder="Titre" 
              required 
            />
            <textarea 
              value={editingAd.description} 
              onChange={(e) => setEditingAd({ ...editingAd, description: e.target.value })} 
              placeholder="Description" 
              required 
            />
            <input 
              type="number" 
              value={editingAd.price} 
              onChange={(e) => setEditingAd({ ...editingAd, price: e.target.value })} 
              placeholder="Prix" 
              required 
            />
            <input type="text" 
              value={editingAd.category} 
              onChange={(e) => setEditingAd({ ...editingAd, category: e.target.value })} 
              placeholder="Catégorie" 
              required 
            />
            <select 
              value={editingAd.status} 
              onChange={(e) => setEditingAd({ ...editingAd, status: e.target.value })}
            >
              <option value="active">Actif</option>
              <option value="vendue">Vendu</option>
            </select>

            <div style={{ marginTop: "10px" }}>
              <button type="submit" style={{ padding: "6px 12px" }}>Enregistrer</button>
              <button type="button" onClick={() => setEditingAd(null)} style={{ marginLeft: "10px", padding: "6px 12px" }}>Annuler</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}







 
 



