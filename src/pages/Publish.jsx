import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

import "./Publish.css";

export default function Publish() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    images: [],
    category: "Autre",
    location: "",
    status: "active",
    contact: "",
  });

  const [previews, setPreviews] = useState([]); // Aperçus images
  const navigate = useNavigate();

  // --- Gestion des champs texte ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // --- Gestion des fichiers ---
  const handleFilesChange = (e) => {
    if (e.target.files.length > 0) {
      setForm({ ...form, images: Array.from(e.target.files) });
    }
  };

  // --- Prévisualisation des images ---
  useEffect(() => {
    const updatePreviews = () => {
      if (form.images.length < 1) {
        setPreviews([]);
        return;
      }

      const objectUrls = form.images.map((file) => URL.createObjectURL(file));
      setPreviews(objectUrls);

      // Nettoyage des URL pour éviter les fuites mémoire
      return () => objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };

    const timeout = setTimeout(updatePreviews, 0);
    return () => clearTimeout(timeout);
  }, [form.images]);

  // --- Soumission du formulaire ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("location", form.location);
    formData.append("status", form.status);
    formData.append("contact", form.contact);

    form.images.forEach((img) => formData.append("images", img));

    try {
      await API.post("/ads", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert("Annonce publiée !");
      navigate("/my-ads");
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de la publication !");
    }
  };

  return (
    <div className="publish-container">
      <h2>Publier une annonce</h2>
      <form className="publish-form" onSubmit={handleSubmit}>
        <input
          className="publish-input"
          name="title"
          placeholder="Titre"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          className="publish-textarea"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          className="publish-input"
          name="price"
          type="number"
          placeholder="Prix"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          className="publish-input"
          type="file"
          name="images"
          accept="image/*"
          multiple
          onChange={handleFilesChange}
        />

        <div className="image-preview">
          {previews.map((src, index) => (
            <img key={index} src={src} alt={`preview ${index}`} />
          ))}
        </div>

        <select
          className="publish-select"
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="Immobilier">Immobilier</option>
          <option value="Véhicules">Véhicules</option>
          <option value="Électronique">Électronique</option>
          <option value="Mode">Mode</option>
          <option value="Services">Services</option>
          <option value="Autre">Autre</option>
        </select>

        <input
          className="publish-input"
          name="location"
          placeholder="Localisation"
          value={form.location}
          onChange={handleChange}
        />

        <input
          className="publish-input"
          name="contact"
          placeholder="Contact (email ou téléphone)"
          value={form.contact}
          onChange={handleChange}
          required
        />

        <select
          className="publish-select"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="active">Active</option>
          <option value="vendue">Vendue</option>
          <option value="supprimée">Supprimée</option>
        </select>

        <button className="publish-button" type="submit">
          Publier
        </button>
      </form>
    </div>
  );
}
