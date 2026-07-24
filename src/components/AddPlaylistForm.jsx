import { useState } from 'react';
import { createPlaylist } from '../services/api.js';

function AddPlaylistForm({ onPlaylistCreated }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    try {
      const response = await createPlaylist(trimmedName);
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
        <div className="form-group">
          <label htmlFor="playlist-name-input" className="add-playlist-form-label">Nombre de la playlist</label>
          <input
            id="playlist-name-input"
            type="text"
            placeholder="Nombre de la playlist"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <button type="submit">Crear</button>
      </form>
      {message && (
        <div 
          className={message.includes('Error') ? 'alert-card error-alert' : 'form-message'} 
          role="alert"
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default AddPlaylistForm;