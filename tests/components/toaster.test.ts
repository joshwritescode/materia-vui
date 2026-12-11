import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { fireEvent, screen } from '@testing-library/vue';
import { nextTick } from 'vue';
import { createToaster } from '../../src';
import { mount } from './helpers';

function setup() {
  const toaster = createToaster();
  mount(`<Toaster :toaster="toaster" />`, () => ({ toaster }));
  return toaster;
}

function deferred<T = void>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe('toaster.promise', () => {
  it('closes the success toast after the default duration', async () => {
    const toaster = setup();
    const save = deferred();
    toaster.promise(save.promise, { loading: 'Saving...', success: 'Saved!' });
    await nextTick();
    expect(screen.getByText('Saving...')).toBeTruthy();

    save.resolve();
    await vi.advanceTimersByTimeAsync(0);
    expect(screen.getByText('Saved!')).toBeTruthy();

    await vi.advanceTimersByTimeAsync(5000);
    expect(toaster.toasts).toHaveLength(0);
  });

  it('does not bring back a toast that was dismissed while loading', async () => {
    const toaster = setup();
    const upload = deferred();
    const id = toaster.promise(upload.promise, { loading: 'Uploading...', success: 'Done' });
    toaster.dismiss(id);

    upload.resolve();
    await vi.advanceTimersByTimeAsync(0);
    expect(toaster.toasts).toHaveLength(0);
    expect(screen.queryByText('Done')).toBeNull();
  });

  it('keeps options the caller set', async () => {
    const toaster = setup();
    const save = deferred();
    toaster.promise(save.promise, { loading: 'Saving...', success: 'Saved!' }, { duration: 8000 });
    save.resolve();
    await vi.advanceTimersByTimeAsync(0);
    expect(toaster.toasts[0]).toMatchObject({ type: 'success', duration: 8000 });
  });
});

describe('toaster.update', () => {
  it('applies a duration-only update instead of using it as the title', async () => {
    const toaster = setup();
    const id = toaster('Saved to FILE 01');
    expect(toaster.update(id, { duration: 2000 })).toBe(true);
    expect(toaster.toasts[0]).toMatchObject({ title: 'Saved to FILE 01', duration: 2000 });
    await nextTick();
    expect(screen.getByText('Saved to FILE 01')).toBeTruthy();
  });

  it('gives the new type its default duration and priority', async () => {
    const toaster = setup();
    const id = toaster.loading('Saving...');
    expect(toaster.toasts[0]).toMatchObject({ duration: Infinity, priority: 'polite' });

    toaster.update(id, { type: 'error', title: 'Save failed' });
    expect(toaster.toasts[0]).toMatchObject({ duration: 5000, priority: 'assertive' });

    await vi.advanceTimersByTimeAsync(5000);
    expect(toaster.toasts).toHaveLength(0);
  });

  it('keeps a duration and priority the caller set when the type changes', () => {
    const toaster = setup();
    const id = toaster.loading('Saving to FILE 01...', { priority: 'assertive', duration: 10000 });
    toaster.update(id, { type: 'success', title: 'Saved!' });
    expect(toaster.toasts[0]).toMatchObject({ priority: 'assertive', duration: 10000 });
  });
});

describe('Toast auto-dismiss', () => {
  it('pauses while hovered and resumes afterwards', async () => {
    const toaster = setup();
    toaster('Saved to FILE 01', { duration: 1000 });
    await nextTick();
    const toast = screen.getByRole('status');

    await fireEvent.pointerEnter(toast);
    await vi.advanceTimersByTimeAsync(5000);
    expect(toaster.toasts).toHaveLength(1);

    await fireEvent.pointerLeave(toast);
    await vi.advanceTimersByTimeAsync(1000);
    expect(toaster.toasts).toHaveLength(0);
  });

  it('does not close under the pointer after leaving with both pointer and focus', async () => {
    const toaster = setup();
    toaster('Saved to FILE 01', { duration: 1000, action: { label: 'OK', dismiss: false } });
    await nextTick();
    const toast = screen.getByRole('status');
    const button = screen.getByRole('button', { name: 'OK' });

    await fireEvent.pointerEnter(toast);
    await fireEvent.focusIn(button);
    await fireEvent.pointerLeave(toast);
    await fireEvent.focusOut(button);
    await fireEvent.pointerEnter(toast);
    await vi.advanceTimersByTimeAsync(5000);
    expect(toaster.toasts).toHaveLength(1);
  });

  it('stays paused while focus moves inside the toast', async () => {
    const toaster = setup();
    toaster('Saved to FILE 01', { duration: 1000, action: { label: 'OK', dismiss: false } });
    await nextTick();
    const toast = screen.getByRole('status');
    const button = screen.getByRole('button', { name: 'OK' });

    await fireEvent.focusIn(button);
    await fireEvent.focusOut(button, { relatedTarget: toast });
    await vi.advanceTimersByTimeAsync(5000);
    expect(toaster.toasts).toHaveLength(1);
  });
});
