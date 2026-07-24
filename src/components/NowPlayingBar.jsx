import { formatDuration } from '../utils/helpers';

function NowPlayingBar({ song }) {
  if (!song) {
    return (
      <div className="now-playing-bar">
        <div className="now-playing-empty">
          Selecciona una canción del catálogo
        </div>
      </div>
    );
  }

  return (
    <div className="now-playing-bar" data-testid="now-playing-bar">
      <div className="song-info">
        <div className="song-title-playing">{song.title}</div>
        <div className="song-details-playing">
          <span className="song-artist-playing">{song.artist}</span>
          <span className="separator">•</span>
          <span className="song-album-playing">{song.album}</span>
        </div>
      </div>
      <div className="song-duration-playing">
        {formatDuration(song.durationInSeconds)}
      </div>
    </div>
  );
}

export default NowPlayingBar;
