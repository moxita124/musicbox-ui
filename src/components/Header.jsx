function Header({ searchQuery, onSearchChange, onToggleSidebar, isSidebarOpen }) {
  return (
    <header className="main-header">
      <div className="header-left">
        <button 
          className="menu-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          aria-expanded={isSidebarOpen}
        >
          <span className="hamburger-icon"></span>
        </button>
        <h1 className="brand-name">MusicBox</h1>
      </div>
      <div className="header-right">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar título, artista o álbum..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Buscador de música"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
