import React, { useState, useEffect } from 'react';
import { getSongs } from '../services/api.js';

function Library() {
  
  const [songs, setSongs] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) {
    return <div>Cargando música...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <div className="library-container">
      <h2>Toda la Música</h2>
      <ul className="song-list">
        {songs.map(song => (
          <li key={song.id} className="song-item">
            <div className="song-title">{song.title}</div>
            <div className="song-artist">{song.artist}</div>
            <div className="song-album">{song.album}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Library;