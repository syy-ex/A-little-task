<template>
  <div class="grid cols-2">
    <Card>
      <div style="display: grid; gap: 10px;">
        <strong>联系我</strong>
        <div style="color: var(--muted);">
          邮箱：<a :href="'mailto:' + p.email" style="text-decoration: underline;">{{ p.email }}</a>
        </div>
        <div style="color: var(--muted);">地点：{{ p.location }}</div>
      </div>
    </Card>

    <Card>
      <div style="display: grid; gap: 10px;">
        <strong>社交链接</strong>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a v-for="s in p.socials" :key="s.href" class="link" :href="s.href" target="_blank" rel="noreferrer">
            {{ s.label }}
          </a>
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
}
.link:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
