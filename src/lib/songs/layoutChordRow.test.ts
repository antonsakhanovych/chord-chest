import { describe, it, expect } from 'vitest';
import { ChordProParser } from 'chordsheetjs';
import { layoutChordRow, splitIntoChunks } from './layoutChordRow';

function firstLine(body: string) {
	const song = new ChordProParser().parse(`{title: T}\n\n${body}\n`);
	const line = song.lines.find((l) => l.items.some((item) => 'chords' in item));
	if (!line) throw new Error('no chord line');
	return line;
}

describe('layoutChordRow', () => {
	it('places each chord above the character it was attached to', () => {
		const layout = layoutChordRow(firstLine('La [Am]la [C]la'));
		expect(layout.lyrics).toBe('La la la');
		expect(layout.chords).toEqual([
			{ chord: 'Am', column: 3 },
			{ chord: 'C', column: 6 }
		]);
	});

	it('keeps the lyrics whole when a chord is wider than its syllable', () => {
		const layout = layoutChordRow(firstLine('Спро[D#m7b5]си Не[Dmaj7]ву.'), (name) => name);
		expect(layout.lyrics).toBe('Спроси Неву.');
		// D#m7b5 ends at column 10, so Dmaj7 moves from 9 to 11.
		expect(layout.chords).toEqual([
			{ chord: 'D#m7b5', column: 4 },
			{ chord: 'Dmaj7', column: 11 }
		]);
	});

	it('measures chords as they are shown', () => {
		const layout = layoutChordRow(firstLine('Спро[D#m7b5]си Не[Dmaj7]ву.'));
		expect(layout.chords).toEqual([
			{ chord: 'D#ø', column: 4 },
			{ chord: 'Dmaj7', column: 9 }
		]);
	});

	it('keeps a one-character gap between chords that would otherwise touch', () => {
		const layout = layoutChordRow(firstLine('[C] [E] [Am]'));
		expect(layout.chords.map((c) => c.column)).toEqual([0, 2, 4]);
	});

	it('separates two chords on the same anchor', () => {
		const layout = layoutChordRow(firstLine('[Am][C]la la'));
		expect(layout.chords).toEqual([
			{ chord: 'Am', column: 0 },
			{ chord: 'C', column: 3 }
		]);
	});
});

describe('splitIntoChunks', () => {
	it('cuts only at spaces with no chord above them', () => {
		// The space after "Спроси" has D#ø above it and the one after "Неву," has Dmaj7 above
		// it, so only the space after "мне" is free.
		const layout = layoutChordRow(firstLine('Спро[D#m7b5]си Не[Dmaj7]ву, мне ты'));
		expect(splitIntoChunks(layout)).toEqual([
			{ chords: '    D#ø  Dmaj7', lyrics: 'Спроси Неву, мне ' },
			{ chords: '', lyrics: 'ты' }
		]);
	});

	it('keeps each chord above the same characters inside its chunk', () => {
		const layout = layoutChordRow(firstLine('La [Am]la [C]la'));
		expect(splitIntoChunks(layout)).toEqual([
			{ chords: '   ', lyrics: 'La ' },
			{ chords: 'Am ', lyrics: 'la ' },
			{ chords: 'C', lyrics: 'la' }
		]);
	});

	it('keeps chords that run past the lyrics', () => {
		const layout = layoutChordRow(firstLine('[C] [E] [Am]'));
		expect(
			splitIntoChunks(layout)
				.map((chunk) => chunk.chords)
				.join('')
		).toBe('C E Am');
	});
});
