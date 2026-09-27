<script lang="ts">
	import { ChordLyricsPair, Tag } from 'chordsheetjs';
	import type { Song } from 'chordsheetjs';
	import { groupTabLines } from '$lib/songs/groupTabLines';

	let { song }: { song: Song } = $props();

	function escapeLyricHtml(text: string): string {
		return text
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/«/g, '&laquo;')
			.replace(/»/g, '&raquo;');
	}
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
					<p class="mt-2 mb-0.5 border-b border-ink-faint/25 pb-1 leading-[1.7em]">
						{#each line.items as item, itemIndex (itemIndex)}
							{#if item instanceof ChordLyricsPair}
								<span class="inline-flex flex-col align-bottom">
									<span
										class={[
											'h-[1.3em] text-[0.85em] leading-[1.3em] font-bold text-mark',
											item.chords && 'pr-[0.5em]'
										]}>{item.chords}</span
									>
									<!-- eslint-disable svelte/no-at-html-tags -- escapeLyricHtml escapes &, <, > before substituting only &laquo;/&raquo; entities, so this is not an XSS vector -->
									<span class="h-[1.7em] whitespace-pre"
										>{@html escapeLyricHtml(item.lyrics ?? '')}</span
									>
									<!-- eslint-enable svelte/no-at-html-tags -->
								</span>
							{/if}
						{/each}
					</p>
				{/if}
			{/if}
		{/each}
	{/each}
</div>
