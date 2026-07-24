import { useState, useEffect } from 'react';
import Library from './pages/Library.jsx';
import AddPlaylistForm from './components/AddPlaylistForm.jsx';
import PlaylistList from './components/PlaylistList.jsx'; 
import Header from './components/Header.jsx';
import NowPlayingBar from './components/NowPlayingBar.jsx';
import PlaylistDetail from './components/PlaylistDetail.jsx';
import { getPlaylists } from './services/api.js';
import './App.css';

function App() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [selectedSong, setSelectedSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchPlaylists = async () => {
    try {
      const response = await getPlaylists();
      setPlaylists(response.data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar las playlists.');
      console.error("Error fetching playlists:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activePlaylist = playlists.find(p => p.id === Number(activePlaylistId));

  const handleSelectPlaylist = (id) => {
    setActivePlaylistId(id);
    setIsSidebarOpen(false);
  };

  const handleGoHome = () => {
    setActivePlaylistId(null);
    setIsSidebarOpen(false);
  };

  return (
    <div className="app-container">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="layout-body">
        {isSidebarOpen && (
          <div 
            className="sidebar-overlay"
            onClick={() => setIsSidebarOpen(false)}
            data-testid="sidebar-overlay"
          />
        )}

        <aside className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`} data-testid="sidebar">
          <nav className="sidebar-nav">
            <button 
              className={`nav-home-btn ${activePlaylistId === null ? 'active-nav' : ''}`}
              onClick={handleGoHome}
            >
              Todo el Catálogo
            </button>
          </nav>
          
          <AddPlaylistForm onPlaylistCreated={() => {
            fetchPlaylists();
            setIsSidebarOpen(false);
          }} />

          {loading && <div className="loading-state">Cargando playlists...</div>}
          {error && <div className="alert-card error-alert" role="alert">{error}</div>}
          {!loading && !error && (
            <PlaylistList 
              playlists={playlists} 
              activePlaylistId={activePlaylistId}
              onSelectPlaylist={handleSelectPlaylist}
            />
          )}
        </aside>
        
        <main className="main-content">
          {activePlaylist ? (
            <PlaylistDetail 
              playlist={activePlaylist}
              selectedSong={selectedSong}
              onSelectSong={setSelectedSong}
              searchQuery={searchQuery}
            />
          ) : (
            <Library 
              playlists={playlists} 
              selectedSong={selectedSong}
              onSelectSong={setSelectedSong}
              searchQuery={searchQuery}
              onSongAdded={fetchPlaylists}
            />
          )}
        </main>
      </div>

      <NowPlayingBar song={selectedSong} />
    </div>
  );
}

export default App;