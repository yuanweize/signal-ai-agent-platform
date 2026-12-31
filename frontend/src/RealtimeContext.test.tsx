import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RealtimeProvider, useRealtime } from './context/RealtimeContext';
import { api } from './api';

const encoder = new TextEncoder();
function Probe() {
  const { connectionState, lastEvent } = useRealtime();
  return <div>{connectionState}:{lastEvent?.id ?? 'none'}</div>;
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('realtime reconnect', () => {
  it('reconnects after clean stream EOF and replays the last event id', async () => {
    localStorage.setItem('token', 'fixture-token');
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const request = vi.fn()
      .mockResolvedValueOnce(new Response(new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode('id: event-1\nevent: update\ndata: {"id":"event-1","type":"update"}\n\n'));
          controller.close();
        },
      })))
      .mockResolvedValueOnce(new Response(new ReadableStream({start() { /* leave connected */ }})));
    vi.stubGlobal('fetch', request);
    render(<RealtimeProvider><Probe /></RealtimeProvider>);
    await act(async () => { await vi.advanceTimersByTimeAsync(0); });
    expect(screen.getByText('reconnecting:event-1')).toBeInTheDocument();
    expect(request).toHaveBeenCalledTimes(1);
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    expect(request).toHaveBeenCalledTimes(2);
    expect(request.mock.calls[1][1].headers['Last-Event-ID']).toBe('event-1');
    expect(screen.getByText('connected:event-1')).toBeInTheDocument();
  });

  it('backs off after repeated initial-frame EOFs and resets after a stable stream', async () => {
    localStorage.setItem('token', 'fixture-token');
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const shortStream = () => new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode('event: system.connected\ndata: {"type":"system.connected"}\n\n'));
        controller.close();
      },
    }));
    const request = vi.fn()
      .mockImplementationOnce(async () => shortStream())
      .mockImplementationOnce(async () => shortStream())
      .mockImplementationOnce(async () => new Response(new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode('event: system.connected\ndata: {"type":"system.connected"}\n\n'));
          setTimeout(() => controller.close(), 11000);
        },
      })))
      .mockImplementation(async () => new Response(new ReadableStream({start() { /* leave connected */ }})));
    vi.stubGlobal('fetch', request);
    render(<RealtimeProvider><Probe /></RealtimeProvider>);
    const advance = async (ms: number) => {
      await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
    };
    await advance(0);
    expect(request).toHaveBeenCalledTimes(1);
    await advance(1000);
    expect(request).toHaveBeenCalledTimes(2);
    await advance(1999);
    expect(request).toHaveBeenCalledTimes(2);
    await advance(1);
    expect(request).toHaveBeenCalledTimes(3);
    await advance(11000);
    await advance(999);
    expect(request).toHaveBeenCalledTimes(3);
    await advance(1);
    expect(request).toHaveBeenCalledTimes(4);
  });

  it('starts on login and aborts/reset on logout without remounting', async () => {
    vi.useFakeTimers();
    const request = vi.fn().mockResolvedValue(new Response(new ReadableStream({start() { /* leave connected */ }})));
    vi.stubGlobal('fetch', request);
    render(<RealtimeProvider><Probe /></RealtimeProvider>);
    expect(screen.getByText('disconnected:none')).toBeInTheDocument();
    expect(request).not.toHaveBeenCalled();
    await act(async () => { api.setToken('fixture-token'); await vi.advanceTimersByTimeAsync(0); });
    expect(request).toHaveBeenCalledTimes(1);
    expect(screen.getByText('connected:none')).toBeInTheDocument();
    const signal = request.mock.calls[0][1].signal as AbortSignal;
    await act(async () => { api.clearToken(); await vi.advanceTimersByTimeAsync(30000); });
    expect(signal.aborted).toBe(true);
    expect(request).toHaveBeenCalledTimes(1);
    expect(screen.getByText('disconnected:none')).toBeInTheDocument();
  });

  it('does not retry unauthorized streams', async () => {
    localStorage.setItem('token', 'fixture-token');
    vi.useFakeTimers();
    const request = vi.fn().mockResolvedValue(new Response(null, {status: 401}));
    vi.stubGlobal('fetch', request);
    render(<RealtimeProvider><Probe /></RealtimeProvider>);
    await act(async () => { await vi.advanceTimersByTimeAsync(30000); });
    expect(request).toHaveBeenCalledTimes(1);
    expect(screen.getByText('disconnected:none')).toBeInTheDocument();
  });
});
