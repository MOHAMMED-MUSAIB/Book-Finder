import { describe, it, expect } from 'vitest';
import { searchBooks } from '@/services/openLibrary';


// This is a lightweight integration test that hits the real API when online.
describe('OpenLibrary service', () => {
it('builds a valid query and receives results', async () => {
const res = await searchBooks({ title: 'Dune', page: 1 });
expect(res).toHaveProperty('docs');
expect(Array.isArray(res.docs)).toBe(true);
}, 10000);
});