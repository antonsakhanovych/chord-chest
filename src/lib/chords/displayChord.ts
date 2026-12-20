// Writes a chord name the way it is shown to the reader. Files keep the spelling that chordsheetjs
// can parse and transpose (m7b5), and the page shows the shorter half-diminished sign (ø).
export function displayChord(name: string): string {
	return name.replace('m7b5', 'ø');
}
