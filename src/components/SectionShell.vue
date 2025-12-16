<template>
  <section class="section" :id="id">
    <div class="container">
      <div style="margin-bottom: 18px;">
        <h2 class="h2">{{ title }}</h2>
        <p class="p">{{ subtitle }}</p>
      </div>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  id: string;
  title: string;
  subtitle: string;
}>();
</script>
