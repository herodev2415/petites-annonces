import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function AdDetails() {
  const { id } = useParams();
  const [ad, setAd] = useState(null);

  useEffect(() => {
    const fetchAd = async () => {
      try {
        const res = await API.get(`/ads/${id}`);
        setAd(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAd();
  }, [id]);

  if (!ad) return <p>Chargement de l'annonce...</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "0 10px" }}>
      <h2>{ad.title}</h2>
      <p>{ad.description}</p>
      <p><strong>Prix :</strong> {ad.price} Ar</p>
      <p><strong>Catégorie :</strong> {ad.category}</p>
      <p><strong>Localisation :</strong> {ad.location}</p>
      <p><strong>Statut :</strong> {ad.status}</p>
      <p><strong>Contact :</strong> {ad.contact}</p>

      {ad.images && ad.images.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
          {ad.images.map((img, idx) => (
            <img
              key={idx}
              src={`http://localhost:5000/uploads/${img}`}
              alt={`${ad.title} ${idx}`}
              style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "5px" }}
            />
          ))}
        </div>
      )}

      <p style={{ marginTop: "15px", fontSize: "0.9em", color: "#555" }}><strong>Publié par :</strong> {ad.username}</p>
    </div>
  );
}
