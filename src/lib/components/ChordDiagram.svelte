<!-- src/lib/components/ChordDiagram.svelte -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { SVGuitarChord } from 'svguitar';
	import { getChordShape, type ChordDefinitions } from '$lib/chords/chordShapes';
	import { displayChord } from '$lib/chords/displayChord';

	let { name, definitions }: { name: string; definitions?: ChordDefinitions | null } = $props();
	let container: HTMLDivElement;

	onMount(() => {
		const shape = getChordShape(name, definitions);
		if (!shape) return;

		new SVGuitarChord(container)
			.configure({ title: displayChord(name) })
			.chord({ fingers: shape.fingers, barres: shape.barres, position: shape.baseFret })
			.draw();
	});
</script>

<div bind:this={container} class="chord-diagram inline-block min-h-24 min-w-20 shrink-0"></div>
