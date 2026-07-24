import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PlaylistList from './PlaylistList';

describe('PlaylistList Component', () => {
  it('should render empty state message when there are no playlists', () => {
    render(<PlaylistList playlists={[]} activePlaylistId={null} onSelectPlaylist={() => {}} />);
    
    expect(screen.getByText('Aún no has creado ninguna playlist.')).toBeInTheDocument();
  });

  it('should render the list of playlists and trigger onSelectPlaylist', async () => {
    const playlists = [
      { id: 1, name: 'Chill Vibes' },
      { id: 2, name: 'Focus Mix' }
    ];
    const onSelectPlaylistMock = vi.fn();
    
    render(
      <PlaylistList 
        playlists={playlists} 
        activePlaylistId={1} 
        onSelectPlaylist={onSelectPlaylistMock} 
      />
    );
    
    const firstItem = screen.getByText('Chill Vibes');
    expect(firstItem).toBeInTheDocument();
    expect(screen.getByText('Focus Mix')).toBeInTheDocument();
    
    await userEvent.click(firstItem);
    expect(onSelectPlaylistMock).toHaveBeenCalledWith(1);
  });
});
