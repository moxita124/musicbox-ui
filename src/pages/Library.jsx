import React, { useState, useEffect } from 'react';
import { getSongs, addSongToPlaylist } from '../services/api.js';

function Library({ playlists }) {
  
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        const response = await getSongs();
        setSongs(response.data);
        setError(null);
      } catch (err) {
        setError('No se pudieron cargar las canciones.');
        console.error("Error fetching songs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const handleAddSong = async (playlistId, songId, songTitle) => {
    if (!playlistId) return;

    try {
      await addSongToPlaylist(playlistId, songId);
      setMessage(`'${songTitle}' añadido a la playlist!`);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error al añadir la canción.');
      console.error(err);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div>Cargando música...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="library-container">
      <h2>Toda la Música</h2>
      {message && <div className="form-message" style={{ marginBottom: '1rem' }}>{message}</div>}
      
      <ul className="song-list">
        {songs.map(song => (
          <li key={song.id} className="song-item">
            <div className="song-details">
              <div className="song-title">{song.title}</div>
              <div className="song-artist">{song.artist}</div>
              <div className="song-album">{song.album}</div>
            </div>
            
            <div className="song-actions">
              <select 
                className="playlist-dropdown"
                onChange={(e) => handleAddSong(e.target.value, song.id, song.title)}
                defaultValue=""
              >
                <option value="" disabled>Añadir a...</option>
                {playlists.map(playlist => (
                  <option key={playlist.id} value={playlist.id}>
                    {playlist.name}
                  </option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Library;