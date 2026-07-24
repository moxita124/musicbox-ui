function PlaylistList({ playlists, activePlaylistId, onSelectPlaylist }) {
  if (playlists.length === 0) {
    return (
      <div className="playlist-sidebar-section">
        <h2 className="sidebar-section-title">Playlists</h2>
        <p className="no-playlists-msg">Aún no has creado ninguna playlist.</p>
      </div>
    );
  }

  return (
    <div className="playlist-sidebar-section">
      <h2 className="sidebar-section-title">Playlists</h2>
      <ul className="playlist-sidebar-list">
        {playlists.map(playlist => (
          <li 
            key={playlist.id} 
            className={`playlist-sidebar-item ${activePlaylistId === playlist.id ? 'active-item' : ''}`}
            onClick={() => onSelectPlaylist(playlist.id)}
          > 
            <div className="playlist-sidebar-name">{playlist.name}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PlaylistList;