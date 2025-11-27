import React, { useEffect, useState } from "react";
import API from "../api/api";

export default function HomeAds() {
  const [ads, setAds] = useState([]);
  const [selectedAd, setSelectedAd] = useState(null);

  // 🔍 Recherche + Filtre
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await API.get("/ads");
        setAds(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAds();
  }, []);

  // 🔎 Filtrage des annonces (corrige bug écran blanc)
  const filteredAds = ads.filter((ad) => {
    const text = (search || "").toLowerCase();

    const matchSearch =
      ad.title?.toLowerCase().includes(text) ||
      ad.description?.toLowerCase().includes(text) ||
      ad.location?.toLowerCase().includes(text);

    const matchCategory =
      categoryFilter === "" || ad.category === categoryFilter;

    return matchSearch && matchCategory;
  });

  // 📌 Categories auto
  const categories = [...new Set(ads.map((a) => a.category))];

  return (
    <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "0 10px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Nos annonces</h2>

      {/* 🔍 Barre de recherche + Filtre */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        
        {/* Recherche (background clair moderne) */}
        <input
          type="text"
          placeholder="Rechercher une annonce..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #bfbfbf",
            background: "#f1f1f1",    // 🎨 plus clair
            color: "#222",
            fontSize: "16px",
          }}
        />

        {/* Filtre catégorie (background harmonieux) */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #bfbfbf",
            background: "#e8e8e8", // 🎨 pas trop sombre
            color: "#222",
            fontSize: "16px",
          }}
        >
          <option value="">Toutes les catégories</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Grille des annonces */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        {filteredAds.map((ad) => (
          <div
            key={ad.id}
            style={{
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              background: "#f5f5f5",
            }}
            onClick={() => setSelectedAd(ad)}
          >
            {ad.images && ad.images.length > 0 && (
              <img
                src={`http://localhost:5000/uploads/${ad.images[0]}`}
                alt={ad.title}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
            )}

            <div
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                background: "rgba(255,255,255,0.85)",
                padding: "2px 6px",
                borderRadius: "5px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {ad.username}
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "10px",
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontWeight: "bold",
              }}
            >
              <span>{ad.title}</span>
              <span>{ad.price} Ar</span>
            </div>
          </div>
        ))}
      </div>

      {/* Popup DETAIL */}
      {selectedAd && (
        <div
          onClick={() => setSelectedAd(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              maxWidth: "800px",
              width: "90%",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <p style={{ fontWeight: "bold" }}>Publié par : {selectedAd.username}</p>
            <h2>{selectedAd.title}</h2>
            <p>{selectedAd.description}</p>
            <p><strong>Prix :</strong> {selectedAd.price} Ar</p>
            <p><strong>Catégorie :</strong> {selectedAd.category}</p>
            <p><strong>Localisation :</strong> {selectedAd.location}</p>
            <p><strong>Statut :</strong> {selectedAd.status}</p>
            <p><strong>Contact :</strong> {selectedAd.contact}</p>

            {selectedAd.images && selectedAd.images.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                {selectedAd.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={`http://localhost:5000/uploads/${img}`}
                    style={{ width: "120px", height: "120px", objectFit: "cover" }}
                  />
                ))}
              </div>
            )}

            <button
              onClick={() => setSelectedAd(null)}
              style={{
                marginTop: "15px",
                padding: "8px 16px",
                background: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
