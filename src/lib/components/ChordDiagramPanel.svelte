<!-- src/lib/components/ChordDiagramPanel.svelte -->
<script lang="ts">
	import ChordDiagram from './ChordDiagram.svelte';
	import type { ChordDefinitions } from '$lib/chords/chordShapes';

	let { chords, definitions }: { chords: string[]; definitions?: ChordDefinitions | null } =
		$props();
</script>

{#if chords.length > 0}
	<div>
		<h2 class="mb-2 font-display text-sm font-bold tracking-wide text-ink-faint uppercase">
			Chords used
		</h2>
		<div class="flex flex-wrap gap-4">
			{#each chords as chord (chord)}
				<ChordDiagram name={chord} {definitions} />
			{/each}
		</div>
	</div>
{/if}
