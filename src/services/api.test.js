import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import { getSongs, createPlaylist, getPlaylists, addSongToPlaylist } from './api';

vi.mock('axios', () => {
  const mockAxios = {
    create: vi.fn().mockReturnThis(),
    get: vi.fn(),
    post: vi.fn()
  };
  return { default: mockAxios };
});

describe('API Service', () => {
  it('should call getSongs endpoint', async () => {
    axios.get.mockResolvedValue({ data: [] });
    await getSongs();
    expect(axios.get).toHaveBeenCalledWith('/songs');
  });

  it('should call createPlaylist endpoint', async () => {
    axios.post.mockResolvedValue({ data: {} });
    await createPlaylist('My Rock Playlist');
    expect(axios.post).toHaveBeenCalledWith('/playlists', { name: 'My Rock Playlist' });
  });

  it('should call getPlaylists endpoint', async () => {
    axios.get.mockResolvedValue({ data: [] });
    await getPlaylists();
    expect(axios.get).toHaveBeenCalledWith('/playlists');
  });

  it('should call addSongToPlaylist endpoint', async () => {
    axios.post.mockResolvedValue({ data: {} });
    await addSongToPlaylist(1, 10);
    expect(axios.post).toHaveBeenCalledWith('/playlists/1/songs/10');
  });

  it('should configure axios instance using axios.create', () => {
    expect(axios.create).toHaveBeenCalled();
    const callArgs = axios.create.mock.calls[0][0];
    expect(callArgs.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(callArgs.baseURL).toBe('http://localhost:8080/api');
  });
});
