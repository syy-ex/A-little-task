<template>
  <Teleport to="body">
  <div class="mask" @click.self="$emit('close')">
    <div class="panel">
      <div class="head">
        <strong>{{ title }}</strong>
        <button class="x" @click="$emit('close')">×</button>
      </div>
      <div class="body">
        <slot />
      </div>
    </div>
  </div>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{ title: string }>();
defineEmits<{ (e: "close"): void }>();
</script>

<style scoped>
.mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  padding: 18px;
  z-index: 1000;
}
.panel {
  width: min(720px, 100%);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(10, 14, 28, 0.92);
  box-shadow: var(--shadow);
  overflow: hidden;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}
.x {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
  cursor: pointer;
}
.body {
  padding: 14px 16px;
}
</style>
