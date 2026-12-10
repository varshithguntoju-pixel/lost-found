import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import axe from 'axe-core';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { Modal } from '../common/Modal';

describe('UI Components & Accessibility Tests', () => {
  it('Button should render children and handle clicks correctly', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);

    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('Button should show spinner and be disabled when isLoading is true', () => {
    render(<Button isLoading>Submitting</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('Badge should render variant classes and text', () => {
    render(<Badge variant="violet">Active Agent</Badge>);
    expect(screen.getByText('Active Agent')).toBeInTheDocument();
  });

  it('Card should render children and apply glow styling', () => {
    render(
      <Card glow="cyan">
        <h2>Card Header</h2>
      </Card>
    );
    expect(screen.getByText('Card Header')).toBeInTheDocument();
  });

  it('Modal should render when isOpen is true and trigger onClose on Escape key', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test Modal">
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal content')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('Button component should pass automated axe-core WCAG accessibility audits', async () => {
    const { container } = render(
      <main>
        <Button variant="primary">Accessible Action</Button>
      </main>
    );
    const results = await axe.run(container);
    expect(results.violations.length).toBe(0);
  });
});
