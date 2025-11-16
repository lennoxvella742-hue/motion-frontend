import React, { useState } from "react";
import "./CreateEventModal.css";

export default function CreateEventModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    type: "Social",
    visibility: "Public",
    
  });
  const [imageUrl, setImageUrl] = useState(null);
const [imageFile, setImageFile] = useState(null);
const [imagePreview, setImagePreview] = useState(null);

// handler
function onPickImage(e) {
  const f = e.target.files?.[0];
  if (!f) return;
  setImageFile(f);
  const localUrl = URL.createObjectURL(f);
  setImagePreview(localUrl);
  setImageUrl(localUrl); // for now we treat preview as imageUrl
}

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();

  // Basic field validation
  if (!form.title || !form.date || !form.time || !form.location) return;

  // Assemble new event object including the uploaded image
  const newEvent = {
    ...form,               // includes title, date, time, location, etc.
    imageUrl: imageUrl || null, // 👈 from your onPickImage handler
  };

  // Trigger the callback to add it
  onCreate?.(newEvent);
  onClose();
};

return (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Create Event</h2>
      <form onSubmit={handleSubmit}>
        <label className="field">
  <span>Cover image (optional)</span>
  <input
    type="file"
    accept="image/*"
    onChange={onPickImage}
  />
</label>

{imagePreview && (
  <div className="image-preview">
    <img src={imagePreview} alt="Cover preview" />
  </div>
)}
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <div className="row">
          <div>
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Time</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <label>Location</label>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
        />

        <label>Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Social">Social</option>
          <option value="Workout">Workout</option>
        </select>

        <label>Visibility</label>
        <select
          name="visibility"
          value={form.visibility}
          onChange={handleChange}
        >
          <option value="Public">Public</option>
          <option value="Private">Private</option>
        </select>

        <div className="modal-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Create
          </button>
        </div>
      </form>
    </div>
  </div>
);
}