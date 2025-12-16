<template>
  <div class="grid cols-3">
    <Card v-for="proj in p.projects" :key="proj.name">
      <div style="display: grid; gap: 10px;">
        <div v-if="proj.cover" style="border-radius: 14px; overflow: hidden; border: 1px solid var(--line);">
          <img :src="proj.cover" alt="" loading="lazy" style="width: 100%; display: block;" />
        </div>

        <strong>{{ proj.name }}</strong>
        <p class="p">{{ proj.desc }}</p>

        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <span
            v-for="t in proj.tech"
            :key="t"
            style="
              font-size: 12px;
              color: var(--muted);
              padding: 5px 9px;
              border-radius: 999px;
              border: 1px solid var(--line);
              background: rgba(255, 255, 255, 0.06);
            "
          >
            {{ t }}
          </span>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 6px;">
          <a v-if="proj.href" class="link" :href="proj.href" target="_blank" rel="noreferrer">Demo</a>
          <a v-if="proj.repo" class="link" :href="proj.repo" target="_blank" rel="noreferrer">Repo</a>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "../ui/Card.vue";
import { profile as p } from "../../data/profile";
</script>

<style scoped>
.link {
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
  transition: transform 180ms ease, background 180ms ease;
}
.link:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.1);
}
</style>
