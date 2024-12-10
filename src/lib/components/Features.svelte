<script lang="ts">
  import Feature from '$lib/components/Feature.svelte';
</script>

<section class="py-16 bg-gradient-to-br from-blue-900  to-black">
  <div class="container mx-auto px-4">
    <h2 class="text-3xl md:text-4xl font-bold text-center mb-8">Features</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- Feature 1 -->
      <Feature 
        title="Quick Links" 
        description="Instant access to your most important sites and tools."
      />
      
      <!-- Feature 2 -->
      <Feature 
        title="To-Do List" 
        description="Stay on top of tasks with an integrated to-do list."
      />
      
      <!-- Feature 3 -->
      <Feature 
        title="Dynamic Backgrounds" 
        description="Enjoy stunning landscapes every time you open a new tab."
      />

      <!-- Feature 4 -->
      <Feature 
        title="Pomodoro Timer" 
        description="Boost productivity with the Pomodoro Technique integrated directly."
      />

      <!-- Feature 5 -->
      <Feature 
        title="Countdown Timer" 
        description="Keep one eye on that upcoming holiday with a customisable countdown timer."
      />

      <!-- Feature 5 -->
      <Feature 
        title="Built In Entertainment" 
        description="Daily motivational messages and a selection of classic movie quotes to make you chuckle."
      />


    </div>
  </div>
</section>