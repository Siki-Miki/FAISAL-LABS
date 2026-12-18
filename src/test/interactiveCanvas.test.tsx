import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import InteractiveCanvas from '@/sections/InteractiveCanvas';

type IntersectionCallback = (
  entries: IntersectionObserverEntry[],
  observer: IntersectionObserver
) => void;

const createContextMock = () => ({
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  moveTo: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  setTransform: vi.fn(),
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 0,
  globalAlpha: 1,
});

type ContextMock = ReturnType<typeof createContextMock>;

const originalIntersectionObserver = globalThis.IntersectionObserver;
const originalResizeObserver = globalThis.ResizeObserver;
const originalRequestAnimationFrame = globalThis.requestAnimationFrame;
const originalCancelAnimationFrame = globalThis.cancelAnimationFrame;
const originalMatchMedia = window.matchMedia;

let intersectionCallback: IntersectionCallback | null = null;
let resizeCallback: ResizeObserverCallback | null = null;
let intersectionDisconnect: ReturnType<typeof vi.fn> = vi.fn();
let resizeDisconnect: ReturnType<typeof vi.fn> = vi.fn();
let contextMock: ContextMock;
let rectSpy: ReturnType<typeof vi.spyOn>;
let cachedBounds = { left: 100, top: 50, width: 1280, height: 720 };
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

class ControlledIntersectionObserver {
  disconnect = intersectionDisconnect;
  observe = vi.fn();
  unobserve = vi.fn();

  constructor(callback: IntersectionObserverCallback) {
    intersectionCallback = callback as IntersectionCallback;
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

class ControlledResizeObserver {
  disconnect = resizeDisconnect;
  observe = vi.fn();
  unobserve = vi.fn();

  constructor(callback: ResizeObserverCallback) {
    resizeCallback = callback;
  }
}

const setViewport = (width: number, height: number) => {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    writable: true,
    value: width,
  });
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    writable: true,
    value: height,
  });
};

const flushAnimationFrame = (timestamp = 16) => {
  const callbacks = [...rafCallbacks.values()];
  rafCallbacks.clear();
  callbacks.forEach((callback) => callback(timestamp));
};

const setIntersection = (isIntersecting: boolean) => {
  act(() => {
    intersectionCallback?.(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
  });
};

const eventListenerCalls = (
  spy: { mock: { calls: unknown[][] } },
  type: string
): unknown[][] => spy.mock.calls.filter((call) => call[0] === type);

describe('InteractiveCanvas', () => {
  beforeEach(() => {
    rafCallbacks.clear();
    nextRafId = 1;
    intersectionCallback = null;
    resizeCallback = null;
    intersectionDisconnect = vi.fn();
    resizeDisconnect = vi.fn();
    cachedBounds = { left: 100, top: 50, width: 1280, height: 720 };
    contextMock = createContextMock();

    setViewport(1440, 900);
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      value: 1,
    });
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 8,
    });
    Object.defineProperty(navigator, 'deviceMemory', {
      configurable: true,
      value: 8,
    });
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: false,
    });
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });

    vi.stubGlobal('IntersectionObserver', ControlledIntersectionObserver);
    vi.stubGlobal('ResizeObserver', ControlledResizeObserver);
    vi.stubGlobal('requestAnimationFrame', requestAnimationFrameMock);
    vi.stubGlobal('cancelAnimationFrame', cancelAnimationFrameMock);
    requestAnimationFrameMock.mockClear();
    cancelAnimationFrameMock.mockClear();

    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(1280);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(720);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => contextMock as unknown as CanvasRenderingContext2D
    );
    rectSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect')
      .mockImplementation(() => {
        const { left, top, width, height } = cachedBounds;
        return {
          x: left,
          y: top,
          left,
          top,
          width,
          height,
          right: left + width,
          bottom: top + height,
          toJSON: () => ({}),
        } as DOMRect;
      });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    globalThis.IntersectionObserver = originalIntersectionObserver;
    globalThis.ResizeObserver = originalResizeObserver;
    globalThis.requestAnimationFrame = originalRequestAnimationFrame;
    globalThis.cancelAnimationFrame = originalCancelAnimationFrame;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('pauses drawing and detaches interaction listeners while offscreen', () => {
    const addListenerSpy = vi.spyOn(window, 'addEventListener');
    const removeListenerSpy = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<InteractiveCanvas />);

    expect(rafCallbacks.size).toBe(0);
    expect(eventListenerCalls(addListenerSpy, 'mousemove')).toHaveLength(0);
    expect(eventListenerCalls(addListenerSpy, 'scroll')).toHaveLength(0);

    setIntersection(true);

    expect(eventListenerCalls(addListenerSpy, 'mousemove')).toHaveLength(1);
    expect(eventListenerCalls(addListenerSpy, 'scroll')).toHaveLength(1);
    expect(rafCallbacks.size).toBe(1);

    flushAnimationFrame(16);
    expect(contextMock.arc).toHaveBeenCalled();
    expect(rafCallbacks.size).toBe(1);

    setIntersection(false);

    expect(eventListenerCalls(removeListenerSpy, 'mousemove')).toHaveLength(1);
    expect(eventListenerCalls(removeListenerSpy, 'scroll')).toHaveLength(1);
    expect(cancelAnimationFrameMock).toHaveBeenCalled();
    expect(rafCallbacks.size).toBe(0);

    const rectCallsWhilePaused = rectSpy.mock.calls.length;
    fireEvent.mouseMove(window, { clientX: 150, clientY: 80 });
    expect(rectSpy).toHaveBeenCalledTimes(rectCallsWhilePaused);

    setIntersection(true);
    expect(rafCallbacks.size).toBe(1);

    unmount();
    expect(eventListenerCalls(removeListenerSpy, 'mousemove').length).toBeGreaterThanOrEqual(2);
    expect(intersectionDisconnect).toHaveBeenCalled();
    expect(resizeDisconnect).toHaveBeenCalled();
  });

  it('caches canvas bounds and refreshes them once per scroll or resize frame', () => {
    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);
    rectSpy.mockClear();

    for (let i = 0; i < 5; i++) {
      fireEvent.mouseMove(window, { clientX: 200 + i, clientY: 100 + i });
    }
    expect(rectSpy).not.toHaveBeenCalled();

    cachedBounds = { left: 90, top: -120, width: 1280, height: 720 };
    act(() => {
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('scroll'));
    });
    expect(rectSpy).not.toHaveBeenCalled();

    flushAnimationFrame(32);
    expect(rectSpy).toHaveBeenCalledTimes(1);

    cachedBounds = { left: 70, top: -240, width: 1280, height: 720 };
    fireEvent.mouseMove(window, { clientX: 200, clientY: 100 });
    expect(rectSpy).toHaveBeenCalledTimes(1);

    cachedBounds = { left: 40, top: 10, width: 1280, height: 720 };
    act(() => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
    });
    expect(rectSpy).toHaveBeenCalledTimes(1);

    flushAnimationFrame(64);
    expect(rectSpy).toHaveBeenCalledTimes(2);

    cachedBounds = { left: 20, top: 30, width: 1280, height: 720 };
    act(() => {
      resizeCallback?.([], {} as ResizeObserver);
    });
    flushAnimationFrame(96);
    expect(rectSpy).toHaveBeenCalledTimes(3);

    unmount();
  });

  it('uses the full particle profile on capable desktops', () => {
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      value: 3,
    });
    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);
    flushAnimationFrame(16);

    const canvas = document.querySelector('canvas');
    expect(contextMock.arc).toHaveBeenCalledTimes(76);
    expect(canvas?.width).toBe(2560);
    expect(canvas?.height).toBe(1440);

    unmount();
  });

  it('uses fewer particles and caps DPR on low-end hardware', () => {
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 4,
    });
    Object.defineProperty(navigator, 'deviceMemory', {
      configurable: true,
      value: 2,
    });
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true,
      value: 3,
    });
    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);
    flushAnimationFrame(16);

    const canvas = document.querySelector('canvas');
    expect(contextMock.arc).toHaveBeenCalledTimes(41);
    expect(canvas?.width).toBe(1920);
    expect(canvas?.height).toBe(1080);

    unmount();
  });

  it('uses the light profile on compact viewports', () => {
    setViewport(390, 844);
    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);
    flushAnimationFrame(16);

    expect(contextMock.arc).toHaveBeenCalledTimes(41);
    unmount();
  });

  it('pauses when the document becomes hidden and resumes when visible again', () => {
    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);
    expect(rafCallbacks.size).toBe(1);

    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: true,
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(rafCallbacks.size).toBe(0);
    expect(contextMock.arc).not.toHaveBeenCalled();

    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: false,
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(rafCallbacks.size).toBe(1);
    flushAnimationFrame(16);
    expect(contextMock.arc).toHaveBeenCalled();

    unmount();
  });

  it('draws a static frame without animation or pointer listeners for reduced motion', () => {
    const addMotionListener = vi.fn();
    const removeMotionListener = vi.fn();
    const matchMediaMock = vi.fn((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: addMotionListener,
      removeEventListener: removeMotionListener,
      dispatchEvent: vi.fn(),
    }));
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: matchMediaMock,
    });
    const addListenerSpy = vi.spyOn(window, 'addEventListener');

    const { unmount } = render(<InteractiveCanvas />);
    setIntersection(true);

    expect(rafCallbacks.size).toBe(0);
    expect(contextMock.arc).toHaveBeenCalledTimes(76);
    expect(eventListenerCalls(addListenerSpy, 'mousemove')).toHaveLength(0);
    expect(eventListenerCalls(addListenerSpy, 'scroll')).toHaveLength(0);

    unmount();
    expect(removeMotionListener).toHaveBeenCalledWith('change', expect.any(Function));
  });
});
