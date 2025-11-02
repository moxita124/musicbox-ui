import React, { useState, useEffect } from 'react';
import Library from './pages/Library.jsx';
import AddPlaylistForm from './components/AddPlaylistForm.jsx';
import PlaylistList from './components/PlaylistList.jsx'; 
import { getPlaylists } from './services/api.js'; 
import './App.css';

function App() {
  
  
  const [playlists, setPlaylists] = useState([]);
  
  
  const fetchPlaylists = async () => {
    try {
      const response = await getPlaylists();
      setPlaylists(response.data);
    } catch (err) {
      console.error("Error fetching playlists:", err);
    }
  };

  
  useEffect(() => {
    fetchPlaylists();
  }, []); 

  return (
    <div className="App">
      
      {}
      <AddPlaylistForm onPlaylistCreated={fetchPlaylists} />
      
      {}
      <PlaylistList playlists={playlists} /> 
      
      <Library />
    </div>
  );
}

export default App;