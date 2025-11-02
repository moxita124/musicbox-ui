import React from 'react';

function PlaylistList({ playlists }) {

  if (playlists.length === 0) {
    return (
      <div className="playlist-container">
        <h2>Tus Playlists</h2>
        <p>Aún no has creado ninguna playlist.</p>
      </div>
    );
  }

  return (
    <div className="playlist-container">
      <h2>Tus Playlists</h2>
      <ul className="playlist-list">
        {playlists.map(playlist => (
          <li key={playlist.id} className="song-item"> 
            <div className="song-title">{playlist.name}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PlaylistList;