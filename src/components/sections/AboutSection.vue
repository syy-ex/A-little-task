<template>
  <div class="grid cols-2">
    <Card>
      <p class="p" style="white-space: pre-wrap;">{{ p.about.intro }}</p>
      <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;">
        <span
          v-for="t in p.about.tags"
          :key="t"
          style="
            font-size: 12px;
            color: var(--muted);
            padding: 6px 10px;
            border-radius: 999px;
            border: 1px solid var(--line);
            background: rgba(255, 255, 255, 0.06);
          "
        >
          {{ t }}
        </span>
      </div>
    </Card>

    <Card>
      <div style="display: grid; gap: 10px;">
        <div><strong>我在意的交付方式</strong></div>
        <ul style="margin: 0; padding-left: 18px; color: var(--muted);">
          <li>先做最小可用版本（能演示）再迭代</li>
          <li>写清验收标准，减少“做完但不对”</li>
          <li>用数据/反馈做下一轮优化</li>
        </ul>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from "../ui/Card.vue";
import { profile as p } from "../../data/profile";
</script>
