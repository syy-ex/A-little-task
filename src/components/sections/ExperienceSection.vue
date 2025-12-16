<template>
  <div class="grid">
    <Card v-for="e in p.experiences" :key="e.title">
      <div style="display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <div>
          <strong>{{ e.title }}</strong>
          <div style="color: var(--muted); font-size: 13px;">{{ e.org }}</div>
        </div>
        <div style="color: var(--muted); font-size: 13px;">{{ e.time }}</div>
      </div>

      <ul style="margin: 10px 0 0; padding-left: 18px; color: var(--muted);">
        <li v-for="h in e.highlights" :key="h">{{ h }}</li>
      </ul>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "../ui/Card.vue";
import { profile as p } from "../../data/profile";
</script>
