import type { ReactNode } from 'react';
import { act, render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Statistics, { AnimatedCounter } from '@/sections/Statistics';
import i18n from '@/i18n';

vi.mock('framer-motion', async () => {
  const React = await import('react');
  const motionProps = new Set([
    'initial',
    'animate',
    'transition',
    'whileHover',
    'whileTap',
    'exit',
  ]);

  const createMotionComponent = (tag: string) => {
    const Component = ({ children, ...props }: Record<string, unknown>) => {
      const domProps: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(props)) {
        if (!motionProps.has(key)) domProps[key] = value;
      }
      return React.createElement(tag, domProps, children as ReactNode);
    };
    return Component;
  };

  return {
    m: new Proxy(
      {},
      {
        get: (_target, tag) => createMotionComponent(String(tag)),
      }
    ),
    useInView: () => true,
  };
});

const originalRequestAnimationFrame = globalThis.requestAnimationFrame;
const originalCancelAnimationFrame = globalThis.cancelAnimationFrame;
const originalMatchMedia = window.matchMedia;

let nextRafId = 1;
const rafCallbacks = new Map<number, FrameRequestCallback>();

const requestAnimationFrameMock = vi.fn((callback: FrameRequestCallback) => {
  const id = nextRafId++;
  rafCallbacks.set(id, callback);
  return id;
});

const cancelAnimationFrameMock = vi.fn((id: number) => {
  rafCallbacks.delete(id);
});

const flushAnimationFrame = (timestamp: number) => {
  const callbacks = [...rafCallbacks.values()];
  rafCallbacks.clear();
  act(() => {
    callbacks.forEach((callback) => callback(timestamp));
  });
};

describe('AnimatedCounter', () => {
  beforeEach(() => {
    rafCallbacks.clear();
    nextRafId = 1;
    requestAnimationFrameMock.mockClear();
    cancelAnimationFrameMock.mockClear();
    vi.stubGlobal('requestAnimationFrame', requestAnimationFrameMock);
    vi.stubGlobal('cancelAnimationFrame', cancelAnimationFrameMock);
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    globalThis.requestAnimationFrame = originalRequestAnimationFrame;
    globalThis.cancelAnimationFrame = originalCancelAnimationFrame;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('animates decimal values with fixed precision and tabular numerals', () => {
    render(<AnimatedCounter end={99.9} suffix="%" duration={1} isInView precision={1} />);

    expect(screen.getByText('0.0%')).toHaveClass('tabular-nums');

    flushAnimationFrame(0);
    flushAnimationFrame(500);
    expect(screen.getByText('87.4%')).toBeInTheDocument();

    flushAnimationFrame(1000);
    expect(screen.getByText('99.9%')).toBeInTheDocument();
    expect(rafCallbacks.size).toBe(0);
  });

  it('formats whole numbers without decimals when precision is omitted', () => {
    render(<AnimatedCounter end={47} suffix="+" duration={1} isInView />);

    expect(screen.getByText('0+')).toHaveClass('tabular-nums');

    flushAnimationFrame(0);
    flushAnimationFrame(1000);
    expect(screen.getByText('47+')).toBeInTheDocument();
  });

  it('jumps to the final value with requested precision for reduced motion', () => {
    const matchMediaMock = vi.fn((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: matchMediaMock,
    });

    render(<AnimatedCounter end={99.9} suffix="%" isInView precision={1} />);

    expect(screen.getByText('0.0%')).toBeInTheDocument();
    flushAnimationFrame(16);
    expect(screen.getByText('99.9%')).toBeInTheDocument();
    expect(rafCallbacks.size).toBe(0);
  });

  it('renders all Statistics counters with the uptime value formatted to one decimal', async () => {
    await i18n.changeLanguage('en');

    render(
      <I18nextProvider i18n={i18n}>
        <Statistics />
      </I18nextProvider>
    );

    expect(screen.getByText('0.0%')).toBeInTheDocument();

    flushAnimationFrame(0);
    flushAnimationFrame(2000);

    const counters = Array.from(document.querySelectorAll('.tabular-nums'));
    expect(counters).toHaveLength(4);
    expect(counters.map((counter) => counter.textContent)).toContain('99.9%');
    expect(screen.getByText('47+')).toBeInTheDocument();
  });
});
