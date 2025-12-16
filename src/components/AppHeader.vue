<template>
  <header class="header">
    <div class="container">
      <div class="header-inner">
        <div class="brand" @click="scrollTo('top')" style="cursor: pointer;">
          <span class="avatar" style="width: 36px; height: 36px; border-radius: 12px;">🧩</span>
          <span>{{ p.name }}</span>
        </div>

        <nav class="nav" aria-label="Primary">
          <a v-for="item in items" :key="item.id" :href="'#' + item.id" @click.prevent="scrollTo(item.id)">
            {{ item.label }}
          </a>
        </nav>

        <BaseButton class="menu-btn" variant="ghost" @click="open = !open">
          {{ open ? "关闭" : "菜单" }}
        </BaseButton>
      </div>

      <div v-if="open" class="mobile-panel">
        <a v-for="item in items" :key="item.id" :href="'#' + item.id" @click.prevent="scrollTo(item.id)">
          {{ item.label }}
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { profile as p } from "../data/profile";
import BaseButton from "./ui/BaseButton.vue";

const open = ref(false);

const items = [
  { id: "about", label: "关于" },
  { id: "skills", label: "技能" },
  { id: "experience", label: "经历" },
  { id: "projects", label: "项目" },
  { id: "contact", label: "联系" },
  { id: "ai", label: "AI" }
];

function scrollTo(id: string) {
  open.value = false;
  const el = id === "top" ? document.body : document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>
