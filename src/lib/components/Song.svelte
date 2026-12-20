<script lang="ts">
	import { Tag } from 'chordsheetjs';
	import type { Song } from 'chordsheetjs';
	import { groupTabLines } from '$lib/songs/groupTabLines';
	import { layoutChordRow, splitIntoChunks } from '$lib/songs/layoutChordRow';

	// Chord and lyric rows share one monospace font and size, so a chord at column N sits exactly
	// above the Nth character of the lyrics. A long line wraps between chunks, never inside a word.
	let { song }: { song: Song } = $props();
</script>

<div class="overflow-x-auto font-display text-ink">
	{#each song.paragraphs as paragraph, paragraphIndex (paragraphIndex)}
		{#each groupTabLines(paragraph.lines) as run, runIndex (runIndex)}
			{#if run.kind === 'tab'}
				<div class="relative mt-4 rounded-sm bg-paper-dark py-3 pr-4 pl-5 shadow-sm">
					<span class="absolute top-2 bottom-2 left-0 w-1.5 rounded-r-sm bg-mark" aria-hidden="true"
					></span>
					<p class="mb-1 text-sm font-bold tracking-wide text-ink-faint uppercase">Tab</p>
					<pre class="overflow-x-auto whitespace-pre text-ink">{run.text}</pre>
				</div>
			{:else}
				{@const line = run.line}
				{#if line.items.length === 1 && line.items[0] instanceof Tag && line.items[0].name === 'comment'}
					<h3 class="mt-4 mb-1 text-sm font-bold tracking-wide text-ink-faint uppercase">
						{line.items[0].value}
					</h3>
				{:else if line.items.length > 0}
					{@const layout = layoutChordRow(line)}
					{@const hasChords = layout.chords.length > 0}
					{@const hasLyrics = layout.lyrics.trim() !== ''}
					<p class="mt-2 mb-0.5 border-b border-ink-faint/25 pb-1 leading-[1.5em]">
						{#each splitIntoChunks(layout) as chunk, chunkIndex (chunkIndex)}<span
								class="inline-block align-bottom whitespace-pre"
								>{#if hasChords}<span class="block font-bold text-mark">{chunk.chords || ' '}</span
									>{/if}{#if hasLyrics}<span class="block">{chunk.lyrics || ' '}</span>{/if}</span
							>{/each}
					</p>
				{/if}
			{/if}
		{/each}
	{/each}
</div>
