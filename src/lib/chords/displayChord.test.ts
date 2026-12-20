import { describe, it, expect } from 'vitest';
import { displayChord } from './displayChord';

describe('displayChord', () => {
	it('shows a half-diminished chord with the ø sign', () => {
		expect(displayChord('D#m7b5')).toBe('D#ø');
		expect(displayChord('Bm7b5/F')).toBe('Bø/F');
	});

	it('leaves other chords as they are', () => {
		expect(displayChord('Dmaj7')).toBe('Dmaj7');
		expect(displayChord('C#m7')).toBe('C#m7');
	});
});
