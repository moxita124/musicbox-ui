import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getSongs = () => {
  return apiClient.get('/songs');
};

export const createPlaylist = (name) => {
  return apiClient.post('/playlists', { name: name });
};

export const getPlaylists = () => {
  return apiClient.get('/playlists');
};

export const addSongToPlaylist = (playlistId, songId) => {
  return apiClient.post(`/playlists/${playlistId}/songs/${songId}`);
};