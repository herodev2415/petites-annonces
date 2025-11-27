import React, { useEffect, useState } from "react";
import API from "../api/api";
import "./Dashboard.css";

export default function Dashboard() {
  const [ads, setAds] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", price: "", image: "" });
  const [editAdId, setEditAdId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedAd, setSelectedAd] = useState(null); // Pour modal détails

  // Fetch all ads
  const fetchAds = async () => {
    try {
      const res = await API.get("/ads");
      setAds(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
  const fetchAds = async () => {
  try {
    const res = await API.get("/ads");
    console.log(res.data); // <- vérifie si tu reçois les annonces
    setAds(res.data);
  } catch (err) {
    console.error(err);
  }
};

  fetchAds();
}, []);

  // Handle form changes
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Create or update ad
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAdId) {
        await API.put(`/ads/${editAdId}`, form, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setEditAdId(null);
      } else {
        await API.post("/ads", form, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      }
      setForm({ title: "", description: "", price: "", image: "" });
      fetchAds();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur !");
    }
  };

  // Edit ad
  const handleEdit = (ad) => {
    setForm(ad);
    setEditAdId(ad.id);
  };

  // Delete ad
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette annonce ?")) return;
    try {
      await API.delete(`/ads/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchAds();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur !");
    }
  };

  // Filtrer les annonces selon la recherche
  const filteredAds = ads.filter(
    (ad) =>
      ad.title.toLowerCase().includes(search.toLowerCase()) ||
      ad.price.toString().includes(search)
  );

  return (
    <div className="dashboard-container">
      <h2>Dashboard - Mes Annonces</h2>

      {/* Formulaire ajout/modif */}
      <form className="ad-form" onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Titre"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          placeholder="Prix"
          type="number"
          value={form.price}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="URL de l'image"
          value={form.image}
          onChange={handleChange}
        />
        <button type="submit">{editAdId ? "Modifier" : "Ajouter"}</button>
      </form>

      {/* Barre de recherche */}
      <input
        className="search-input"
        type="text"
        placeholder="Rechercher une annonce..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Liste des annonces */}
      <div className="ads-list">
        {filteredAds.map((ad) => (
          <div className="ad-card" key={ad.id}>
            {ad.image && <img src={ad.image} alt={ad.title} className="ad-image" />}
            <div className="ad-info">
              <h3>{ad.title}</h3>
              <p className="ad-price">{ad.price} €</p>
              <div className="ad-actions">
                <button onClick={() => setSelectedAd(ad)}>Voir détails</button>
                <button className="edit-btn" onClick={() => handleEdit(ad)}>Modifier</button>
                <button className="delete-btn" onClick={() => handleDelete(ad.id)}>Supprimer</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal détails */}
      {selectedAd && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={() => setSelectedAd(null)}>
              &times;
            </span>
            <h3>{selectedAd.title}</h3>
            <p>{selectedAd.description}</p>
            <p className="ad-price">{selectedAd.price} €</p>
            {selectedAd.image && <img src={selectedAd.image} alt={selectedAd.title} />}
          </div>
        </div>
      )}
    </div>
  );
}


