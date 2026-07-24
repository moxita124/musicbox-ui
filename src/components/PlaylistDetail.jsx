import { formatDuration } from '../utils/helpers';

function PlaylistDetail({ playlist, selectedSong, onSelectSong, searchQuery }) {
  const totalDuration = playlist.songs.reduce((acc, song) => acc + (song.durationInSeconds || 0), 0);
  const formattedTotalDuration = formatDuration(totalDuration);
  const songCount = playlist.songs.length;
  const playlistInitial = playlist.name ? playlist.name.charAt(0).toUpperCase() : 'P';

  const filteredSongs = playlist.songs.filter(song => {
    const query = searchQuery.toLowerCase();
    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
  });

  return (
    <div className="playlist-detail-container" data-testid="playlist-detail">
      <div className="playlist-hero">
        <div className="playlist-cover-placeholder">
          {playlistInitial}
        </div>
        <div className="playlist-hero-info">
          <span className="playlist-tag">PLAYLIST</span>
          <h2 className="playlist-detail-title">{playlist.name}</h2>
          <div className="playlist-meta">
            <span className="playlist-meta-owner">MusicBox</span>
            <span className="meta-separator">•</span>
            <span className="playlist-meta-songs">{songCount} {songCount === 1 ? 'canción' : 'canciones'}</span>
            <span className="meta-separator">•</span>
            <span className="playlist-meta-duration">duración total {formattedTotalDuration}</span>
          </div>
        </div>
      </div>

      <div className="playlist-songs-list">
        {filteredSongs.length === 0 ? (
          <p className="no-songs-msg">No se encontraron canciones en esta playlist.</p>
        ) : (
          <table className="songs-table">
            <thead>
              <tr>
                <th className="col-index">#</th>
                <th className="col-title">Título</th>
                <th className="col-album">Álbum</th>
                <th className="col-duration">Duración</th>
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PlaylistDetail;
