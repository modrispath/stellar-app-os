import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import VerifierBoundaryPage, { metadata } from './page';

vi.mock('@/components/organisms/BoundaryVisualizer', () => ({
  BoundaryVisualizer: () => <div data-testid="boundary-visualizer" />,
}));

describe('verifier boundary page', () => {
  it('renders the flight-log boundary visualizer with verifier context', () => {
    render(<VerifierBoundaryPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /drone flight log boundary verification/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId('boundary-visualizer')).toBeInTheDocument();
    expect(screen.getByText(/KML or GeoJSON drone flight log/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to verification queue/i })).toHaveAttribute(
      'href',
      '/verifier/queue'
    );
  });

  it('exposes route metadata for the boundary verification tool', () => {
    expect(metadata.title).toMatch(/boundary verification/i);
    expect(metadata.description).toMatch(/KML or GeoJSON/i);
  });
});
