import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PlaylistDetail from './PlaylistDetail';

describe('PlaylistDetail Component', () => {
  const mockPlaylist = {
    id: 1,
    name: 'Jazz Lounge',
    songs: [
      { id: 101, title: 'Blue In Green', artist: 'Miles Davis', album: 'Kind of Blue', durationInSeconds: 337 },
      { id: 102, title: 'Take Five', artist: 'Dave Brubeck', album: 'Time Out', durationInSeconds: 324 }
    ]
  };

  it('should render playlist details and total duration info', () => {
    render(
      <PlaylistDetail 
        playlist={mockPlaylist} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="" 
      />
    );
    expect(screen.getByText('Jazz Lounge')).toBeInTheDocument();
    expect(screen.getByText('J')).toBeInTheDocument();
    expect(screen.getByText('2 canciones')).toBeInTheDocument();
    expect(screen.getByText('duración total 11:01')).toBeInTheDocument();
  });

  it('should filter songs based on searchQuery', () => {
    render(
      <PlaylistDetail 
        playlist={mockPlaylist} 
        selectedSong={null} 
        onSelectSong={() => {}} 
        searchQuery="Take" 
      />
    );
    expect(screen.getByText('Take Five')).toBeInTheDocument();
    expect(screen.queryByText('Blue In Green')).not.toBeInTheDocument();
  });

  it('should invoke onSelectSong when a row is clicked', async () => {
    const onSelectSongMock = vi.fn();
    render(
      <PlaylistDetail 
        playlist={mockPlaylist} 
        selectedSong={null} 
        onSelectSong={onSelectSongMock} 
        searchQuery="" 
      />
    );
    const row = screen.getByText('Blue In Green');
    await userEvent.click(row);
    expect(onSelectSongMock).toHaveBeenCalledWith(mockPlaylist.songs[0]);
  });
});
