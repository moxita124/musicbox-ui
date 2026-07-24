import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { getPlaylists, getSongs } from './services/api';

vi.mock('./services/api', () => ({
  getPlaylists: vi.fn(),
  getSongs: vi.fn()
}));

describe('App Component', () => {
  it('should render loading state of playlists', () => {
    getPlaylists.mockReturnValue(new Promise(() => {}));
    getSongs.mockReturnValue(new Promise(() => {}));
    
    render(<App />);
    
    expect(screen.getByText('Cargando playlists...')).toBeInTheDocument();
  });

  it('should render error state of playlists when fetching fails', async () => {
    getPlaylists.mockRejectedValue(new Error('Network Error'));
    getSongs.mockResolvedValue({ data: [] });
    
    render(<App />);
    
    expect(await screen.findByText('No se pudieron cargar las playlists.')).toBeInTheDocument();
  });

  it('should render main content and list playlists', async () => {
    const mockPlaylists = [{ id: 1, name: 'Jazz', songs: [] }];
    getPlaylists.mockResolvedValue({ data: mockPlaylists });
    getSongs.mockResolvedValue({ data: [] });
    
    render(<App />);
    
    expect(await screen.findByText('Jazz')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Crear Nueva Playlist' })).toBeInTheDocument();
  });

  it('should toggle view between catalog and active playlist detail when selected', async () => {
    const mockPlaylists = [
      { 
        id: 1, 
        name: 'Chill Mix', 
        songs: [{ id: 101, title: 'Chill Song', artist: 'Artist C', album: 'Album C', durationInSeconds: 150 }] 
      }
    ];
    getPlaylists.mockResolvedValue({ data: mockPlaylists });
    getSongs.mockResolvedValue({ data: [] });
    
    render(<App />);
    
    const playlistItem = await screen.findByText('Chill Mix');
    await userEvent.click(playlistItem);
    
    expect(await screen.findByText('duración total 02:30')).toBeInTheDocument();
    expect(screen.getByText('Chill Song')).toBeInTheDocument();
    
    const homeBtn = screen.getByRole('button', { name: /Todo el Catálogo/i });
    await userEvent.click(homeBtn);
    
    expect(screen.queryByText('duración total 02:30')).not.toBeInTheDocument();
  });
});
