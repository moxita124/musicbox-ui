import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddPlaylistForm from './AddPlaylistForm';
import { createPlaylist } from '../services/api';

vi.mock('../services/api', () => ({
  createPlaylist: vi.fn()
}));

describe('AddPlaylistForm Component', () => {
  it('should render the form with visible label and button', () => {
    render(<AddPlaylistForm onPlaylistCreated={() => {}} />);
    
    expect(screen.getByLabelText('Nombre de la playlist')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Crear' })).toBeInTheDocument();
  });

  it('should allow user to type and submit successfully', async () => {
    const onPlaylistCreatedMock = vi.fn();
    createPlaylist.mockResolvedValue({ data: { name: 'Jazz Mix' } });
    
    render(<AddPlaylistForm onPlaylistCreated={onPlaylistCreatedMock} />);
    
    const input = screen.getByLabelText('Nombre de la playlist');
    const button = screen.getByRole('button', { name: 'Crear' });
    
    await userEvent.type(input, 'Jazz Mix');
    await userEvent.click(button);
    
    expect(createPlaylist).toHaveBeenCalledWith('Jazz Mix');
    expect(input).toHaveValue('');
    expect(await screen.findByText('¡Lista "Jazz Mix" creada!')).toBeInTheDocument();
    expect(onPlaylistCreatedMock).toHaveBeenCalled();
  });

  it('should show error message when API fails', async () => {
    createPlaylist.mockRejectedValue(new Error('Network error'));
    
    render(<AddPlaylistForm onPlaylistCreated={() => {}} />);
    
    const input = screen.getByLabelText('Nombre de la playlist');
    const button = screen.getByRole('button', { name: 'Crear' });
    
    await userEvent.type(input, 'Jazz Mix');
    await userEvent.click(button);
    
    expect(await screen.findByText('Error al crear la lista.')).toBeInTheDocument();
  });

  it('should trim playlist name before submitting', async () => {
    const onPlaylistCreatedMock = vi.fn();
    createPlaylist.mockResolvedValue({ data: { name: 'Jazz Mix' } });
    
    render(<AddPlaylistForm onPlaylistCreated={onPlaylistCreatedMock} />);
    
    const input = screen.getByLabelText('Nombre de la playlist');
    const button = screen.getByRole('button', { name: 'Crear' });
    
    await userEvent.type(input, '  Jazz Mix  ');
    await userEvent.click(button);
    
    expect(createPlaylist).toHaveBeenCalledWith('Jazz Mix');
    expect(input).toHaveValue('');
    expect(await screen.findByText('¡Lista "Jazz Mix" creada!')).toBeInTheDocument();
    expect(onPlaylistCreatedMock).toHaveBeenCalled();
  });

  it('should not call createPlaylist when name contains only spaces', async () => {
    createPlaylist.mockClear();
    render(<AddPlaylistForm onPlaylistCreated={() => {}} />);
    
    const input = screen.getByLabelText('Nombre de la playlist');
    const button = screen.getByRole('button', { name: 'Crear' });
    
    await userEvent.type(input, '   ');
    await userEvent.click(button);
    
    expect(createPlaylist).not.toHaveBeenCalled();
  });
});
