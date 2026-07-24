import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header';

describe('Header Component', () => {
  it('should render brand name and search input', () => {
    render(
      <Header 
        searchQuery="" 
        onSearchChange={() => {}} 
        onToggleSidebar={() => {}} 
        isSidebarOpen={false} 
      />
    );
    expect(screen.getByRole('heading', { name: 'MusicBox' })).toBeInTheDocument();
    expect(screen.getByLabelText('Buscador de música')).toBeInTheDocument();
  });

  it('should trigger search callback on input change', async () => {
    const onSearchChangeMock = vi.fn();
    render(
      <Header 
        searchQuery="" 
        onSearchChange={onSearchChangeMock} 
        onToggleSidebar={() => {}} 
        isSidebarOpen={false} 
      />
    );
    const input = screen.getByLabelText('Buscador de música');
    await userEvent.type(input, 'Rock');
    expect(onSearchChangeMock).toHaveBeenCalled();
  });

  it('should call onToggleSidebar when toggle button is clicked', async () => {
    const onToggleSidebarMock = vi.fn();
    render(
      <Header 
        searchQuery="" 
        onSearchChange={() => {}} 
        onToggleSidebar={onToggleSidebarMock} 
        isSidebarOpen={false} 
      />
    );
    const button = screen.getByRole('button', { name: 'Toggle sidebar' });
    await userEvent.click(button);
    expect(onToggleSidebarMock).toHaveBeenCalled();
  });
});
