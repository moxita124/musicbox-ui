import React, { useState } from 'react';
import { createPlaylist } from '../services/api.js';

function AddPlaylistForm({ onPlaylistCreated }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name) return;

    try {
      const response = await createPlaylist(name);
      setName('');
      setMessage(`¡Lista "${response.data.name}" creada!`);

      onPlaylistCreated(); 
      
      setTimeout(() => setMessage(''), 3000);

    } catch (err) {
      setMessage('Error al crear la lista.');
      console.error(err);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
  <div className="add-playlist-form">
      <h2>Crear Nueva Playlist</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre de la playlist"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Crear</button>
      </form>
      {message && <div className="form-message">{message}</div>}
    </div>
  );
}

export default AddPlaylistForm;