import '@testing-library/jest-dom';

// Mock global fetch for tests
global.fetch = jest.fn(() => Promise.resolve({
  ok: true,
  json: async () => ({}),
} as any)) as any;