import { ChordLyricsPair, type Line } from 'chordsheetjs';
import { displayChord } from '$lib/chords/displayChord';

export interface PlacedChord {
	chord: string;
	column: number;
}

export interface ChordRowLayout {
	chords: PlacedChord[];
	lyrics: string;
}

export const MIN_CHORD_GAP_CHARS = 1;

// Lays a line out as two monospace rows, the way chord sheets are written by hand: the lyrics
// stay one unbroken string, and each chord sits above the character it was attached to. A chord
// wider than its syllable pushes the next chord right (keeping at least one space between them)
// instead of stretching the lyrics, so words are never split by a gap. Widths are measured on
// the chord as it is shown (formatChord), since that is what takes up room on the row.
export function layoutChordRow(
	line: Line,
	formatChord: (name: string) => string = displayChord
): ChordRowLayout {
	const pairs = line.items.filter(
		(item): item is ChordLyricsPair => item instanceof ChordLyricsPair
	);

	const chords: PlacedChord[] = [];
	let lyrics = '';
	let cursor = 0;

	for (const pair of pairs) {
		const anchor = lyrics.length;
		lyrics += pair.lyrics ?? '';
		if (!pair.chords) continue;

		const chord = formatChord(pair.chords);
		const minColumn = chords.length > 0 ? cursor + MIN_CHORD_GAP_CHARS : 0;
		const column = Math.max(anchor, minColumn);
		chords.push({ chord, column });
		cursor = column + chord.length;
	}

	return { chords, lyrics };
}

// The chord row as plain text: each chord preceded by the spaces that reach its column.
export function chordRowText(chords: PlacedChord[]): string {
	let row = '';
	for (const { chord, column } of chords) {
		row += ' '.repeat(column - row.length) + chord;
	}
	return row;
}

export interface LayoutChunk {
	chords: string;
	lyrics: string;
}

// Cuts a laid-out line into pieces that can wrap onto the next line on a narrow screen. A cut is
// made only right after a space in the lyrics with no chord above it, so no word and no chord is
// ever split, and within each piece the chords stay above the same characters.
export function splitIntoChunks(layout: ChordRowLayout): LayoutChunk[] {
	const chords = chordRowText(layout.chords);
	const width = Math.max(chords.length, layout.lyrics.length);

	const chunks: LayoutChunk[] = [];
	let start = 0;
	for (let column = 0; column < width; column += 1) {
		const isFreeSpace = layout.lyrics[column] === ' ' && (chords[column] ?? ' ') === ' ';
		if (isFreeSpace && column + 1 < width) {
			chunks.push({
				chords: chords.slice(start, column + 1),
				lyrics: layout.lyrics.slice(start, column + 1)
			});
			start = column + 1;
		}
	}
	chunks.push({ chords: chords.slice(start), lyrics: layout.lyrics.slice(start) });
	return chunks;
}
