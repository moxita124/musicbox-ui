import { useState, useEffect } from 'react';
import { getSongs, addSongToPlaylist } from '../services/api.js';
import { formatDuration } from '../utils/helpers.js';

function Library({ playlists, selectedSong, onSelectSong, searchQuery, onSongAdded }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [selectValues, setSelectValues] = useState({});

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

  const handleAddSong = async (playlistId, song) => {
    if (!playlistId) return;

    setSelectValues(prev => ({ ...prev, [song.id]: playlistId }));

    try {
      await addSongToPlaylist(playlistId, song.id);
      setMessage(`'${song.title}' añadido a la playlist!`);
      if (onSongAdded) {
        onSongAdded();
      }
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error al añadir la canción.');
      console.error(err);
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setSelectValues(prev => ({ ...prev, [song.id]: '' }));
    }
  };

  const filteredSongs = songs.filter(song => {
    const query = searchQuery.toLowerCase();
    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
  });

  if (loading) return <div className="loading-state">Cargando música...</div>;
  if (error) return <div className="alert-card error-alert" role="alert">{error}</div>;

  return (
    <div className="library-container">
      <h2 className="library-title">Toda la Música</h2>
      {message && (
        <div 
          className={message.includes('Error') ? 'alert-card error-alert' : 'form-message'} 
          style={{ marginBottom: '1rem' }} 
          role="alert"
        >
          {message}
        </div>
      )}
      
      <div className="playlist-songs-list">
        {filteredSongs.length === 0 ? (
          <p className="no-songs-msg">No se encontraron canciones en el catálogo.</p>
        ) : (
          <table className="songs-table">
            <thead>
              <tr>
                <th className="col-index">#</th>
                <th className="col-title">Título</th>
                <th className="col-album">Álbum</th>
                <th className="col-duration">Duración</th>
                <th className="col-actions"></th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs.map((song, index) => (
                <tr 
                  key={song.id}
                  className={`song-row ${selectedSong?.id === song.id ? 'active-song' : ''}`}
                  onClick={() => onSelectSong(song)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSong(song);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Seleccionar canción ${song.title} de ${song.artist}`}
                >
                  <td className="col-index">{index + 1}</td>
                  <td className="col-title">
                    <div className="song-title-main">{song.title}</div>
                    <div className="song-artist-sub">{song.artist}</div>
                  </td>
                  <td className="col-album">{song.album}</td>
                  <td className="col-duration">{formatDuration(song.durationInSeconds)}</td>
                  <td className="col-actions">
                    <select 
                      className="playlist-dropdown"
                      value={selectValues[song.id] || ""}
                      onChange={(e) => handleAddSong(e.target.value, song)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Añadir canción ${song.title} a una playlist`}
                    >
                      <option value="" disabled>Añadir a...</option>
                      {playlists.map(playlist => (
                        <option key={playlist.id} value={playlist.id}>
                          {playlist.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Library;