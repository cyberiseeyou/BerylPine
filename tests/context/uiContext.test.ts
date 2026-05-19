import { renderHook } from '@testing-library/react';
import { UiProvider, useUi } from '@/context/uiContext';

test('default theme is light', () => {
  const { result } = renderHook(() => useUi(), { wrapper: UiProvider });
  expect(result.current.state.theme).toBe('light');
});
