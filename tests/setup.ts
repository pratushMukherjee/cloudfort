// Test setup for Vitest
// Pure logic tests - no database required

beforeAll(() => {
  // Set timezone for consistent date handling in tests
  process.env.TZ = "UTC";
});

afterAll(() => {
  // Cleanup
});
