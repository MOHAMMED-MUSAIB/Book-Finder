import { describe, it, expect } from 'vitest';
import { coverUrl, workKeyToId } from '@/utils/format';


describe('format utils', () => {
it('coverUrl returns placeholder when missing', () => {
expect(coverUrl(undefined)).toContain('placehold.co');
});
it('workKeyToId extracts id', () => {
expect(workKeyToId('/works/OL8008880W')).toBe('OL8008880W');
});
});