import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NowPlayingBar from './NowPlayingBar';

describe('NowPlayingBar Component', () => {
  it('should render empty state message when no song is selected', () => {
    render(<NowPlayingBar song={null} />);
    expect(screen.getByText('Selecciona una canción del catálogo')).toBeInTheDocument();
  });

  it('should render song details and duration formatted', () => {
    const mockSong = {
      title: 'Song Title',
      artist: 'Song Artist',
      album: 'Song Album',
      durationInSeconds: 215
    };
    render(<NowPlayingBar song={mockSong} />);
    expect(screen.getByText('Song Title')).toBeInTheDocument();
    expect(screen.getByText('Song Artist')).toBeInTheDocument();
    expect(screen.getByText('Song Album')).toBeInTheDocument();
    expect(screen.getByText('03:35')).toBeInTheDocument();
  });
});
