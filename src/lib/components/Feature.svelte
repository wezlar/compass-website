<script lang="ts">
  interface Props {
		title: string;
    description: string;
	} 
  let { title, description}: Props = $props();
</script>
<div
  class="p-6 bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition"
>
  <h3 class="text-xl font-semibold text-blue-400">{title}</h3>
  <p class="mt-2 text-gray-300">
    {description}
  </p>
</div>
