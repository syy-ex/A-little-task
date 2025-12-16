<template>
  <section class="section hero" id="top">
    <div class="container">
      <div class="hero-panel">
        <div class="hero-inner">
          <div>
            <h1 class="hero-title">
              {{ p.name }}
              <span style="color: rgba(var(--c-cyan-rgb), 0.95);"> Portfolio</span>
            </h1>
            <p class="hero-sub">{{ p.tagline }}</p>

            <div class="hero-actions" style="margin-top: 14px;">
              <BaseButton @click="go('projects')">看项目</BaseButton>
              <BaseButton variant="ghost" @click="go('contact')">联系我</BaseButton>
              <a class="p" :href="'mailto:' + p.email" style="padding: 10px 0; text-decoration: underline;">
                {{ p.email }}
              </a>
            </div>
          </div>

          <div style="display: grid; gap: 12px; justify-items: end;">
            <div class="avatar">✨</div>
            <div style="color: var(--muted); font-size: 13px;">
              {{ p.location }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import BaseButton from "../ui/BaseButton.vue";
import { profile as p } from "../../data/profile";

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>
