<template>
  <div class="grid cols-2 skills">
    <Card v-for="s in p.skills" :key="s.name">
      <div class="skill-row" :style="{ '--level': s.level }">
        <div style="display: flex; justify-content: space-between; gap: 12px;">
          <strong>{{ s.name }}</strong>
          <span style="color: var(--muted); font-size: 13px;">{{ s.level }}%</span>
        </div>
        <div class="skill-bar" aria-hidden="true">
          <i></i>
        </div>
        <div v-if="s.note" style="color: var(--muted); font-size: 13px;">
          {{ s.note }}
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "../ui/Card.vue";
import { profile as p } from "../../data/profile";
</script>
