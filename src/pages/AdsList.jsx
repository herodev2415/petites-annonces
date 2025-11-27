import React, { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function AdsList() {
  const [ads, setAds] = useState([]);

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

  return (
    <div style={{ maxWidth: "1000px", margin: "20px auto", padding: "0 10px" }}>
      <h2>Liste des annonces</h2>
      {ads.length === 0 ? (
        <p>Pas encore d'annonces disponibles.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
          {ads.map((ad) => (
            <div key={ad.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
              <h3>
                <Link to={`/ads/${ad.id}`}>{ad.title}</Link>
              </h3>
              <p>{ad.description}</p>
              <p><strong>Prix :</strong> {ad.price} Ar</p>
              <p><strong>Catégorie :</strong> {ad.category}</p>
              <p><strong>Localisation :</strong> {ad.location}</p>
              <p><strong>Statut :</strong> {ad.status}</p>
              <p><strong>Contact :</strong> {ad.contact}</p>

              {ad.images && ad.images.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "10px" }}>
                  {ad.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={`http://localhost:5000/uploads/${img}`}
                      alt={`${ad.title} ${idx}`}
                      style={{ width: "100%", maxWidth: "120px", height: "100px", objectFit: "cover", borderRadius: "5px" }}
                    />
                  ))}
                </div>
              )}
              <p style={{ marginTop: "10px", fontSize: "0.9em", color: "#555" }}><strong>Publié par :</strong> {ad.username}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
