<template>
  <button :class="['btn', variant]" :type="type" v-bind="$attrs">
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "ghost";
    type?: "button" | "submit" | "reset";
  }>(),
  { variant: "primary", type: "button" }
);
</script>

<style scoped>
.btn {
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 14px;
  padding: 10px 12px;
  cursor: pointer;
  transition:
    transform 180ms ease,
    background 180ms ease,
    border-color 180ms ease;
  color: var(--text);
}
.btn:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.28);
}

.primary {
  background: linear-gradient(
    135deg,
    rgba(var(--c-violet-rgb), 0.55),
    rgba(var(--c-cyan-rgb), 0.45)
  );
}
.primary:hover {
  background: linear-gradient(
    135deg,
    rgba(var(--c-violet-rgb), 0.68),
    rgba(var(--c-cyan-rgb), 0.56)
  );
}

.ghost {
  background: rgba(255, 255, 255, 0.06);
}
.ghost:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
