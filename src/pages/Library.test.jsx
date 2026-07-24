import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Library from './Library';
import { getSongs, addSongToPlaylist } from '../services/api';

vi.mock('../services/api', () => ({
  getSongs: vi.fn(),
  addSongToPlaylist: vi.fn()
}));

describe('Library Page', () => {
  it('should render loading state initially', () => {
    getSongs.mockReturnValue(new Promise(() => {}));
    
    render(
      <Library 
        playlists={[]} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="" 
        onSongAdded={() => {}} 
      />
    );
    
    expect(screen.getByText('Cargando música...')).toBeInTheDocument();
  });

  it('should render error message when fetching fails', async () => {
    getSongs.mockRejectedValue(new Error('Fetch failed'));
    
    render(
      <Library 
        playlists={[]} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="" 
        onSongAdded={() => {}} 
      />
    );
    
    expect(await screen.findByText('No se pudieron cargar las canciones.')).toBeInTheDocument();
  });

  it('should render list of songs and filter by searchQuery', async () => {
    const mockSongs = [
      { id: 1, title: 'Title A', artist: 'Artist A', album: 'Album A', durationInSeconds: 180 },
      { id: 2, title: 'Jazz Classic', artist: 'Artist B', album: 'Album B', durationInSeconds: 240 }
    ];
    getSongs.mockResolvedValue({ data: mockSongs });
    
    render(
      <Library 
        playlists={[]} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="Jazz" 
        onSongAdded={() => {}} 
      />
    );
    
    expect(await screen.findByText('Jazz Classic')).toBeInTheDocument();
    expect(screen.queryByText('Title A')).not.toBeInTheDocument();
  });

  it('should trigger onSelectSong when clicking a song row', async () => {
    const mockSongs = [
      { id: 1, title: 'Title A', artist: 'Artist A', album: 'Album A', durationInSeconds: 180 }
    ];
    getSongs.mockResolvedValue({ data: mockSongs });
    const onSelectSongMock = vi.fn();
    
    render(
      <Library 
        playlists={[]} 
        selectedSong={null} 
        onSelectSong={onSelectSongMock} 
        searchQuery="" 
        onSongAdded={() => {}} 
      />
    );
    
    const row = await screen.findByText('Title A');
    await userEvent.click(row);
    expect(onSelectSongMock).toHaveBeenCalledWith(mockSongs[0]);
  });

  it('should add song to playlist, trigger onSongAdded, show success message, and reset dropdown value', async () => {
    const mockSongs = [
      { id: 1, title: 'Title A', artist: 'Artist A', album: 'Album A', durationInSeconds: 180 }
    ];
    const mockPlaylists = [
      { id: 10, name: 'My Rock' }
    ];
    getSongs.mockResolvedValue({ data: mockSongs });
    addSongToPlaylist.mockResolvedValue({ data: {} });
    const onSongAddedMock = vi.fn();
    
    render(
      <Library 
        playlists={mockPlaylists} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="" 
        onSongAdded={onSongAddedMock} 
      />
    );
    
    const select = await screen.findByLabelText('Añadir canción Title A a una playlist');
    expect(select).toHaveValue('');
    
    await userEvent.selectOptions(select, '10');
    
    expect(addSongToPlaylist).toHaveBeenCalledWith('10', 1);
    expect(await screen.findByText("'Title A' añadido a la playlist!")).toBeInTheDocument();
    expect(onSongAddedMock).toHaveBeenCalled();
    expect(select).toHaveValue('');
  });
});
