<template>
  <div>
    <UniverseBackground />
    <AppHeader />

    <main class="main">
      <HeroSection />

      <SectionShell id="about" title="关于我" subtitle="简短但信息密度高">
        <AboutSection v-reveal />
      </SectionShell>

      <SectionShell id="skills" title="技能" subtitle="我会什么，以及熟练度（level仅供参考）">
        <SkillsSection v-reveal />
      </SectionShell>

      <SectionShell id="experience" title="经历" subtitle="做过什么、解决过什么问题">
        <ExperienceSection v-reveal />
      </SectionShell>

      <SectionShell id="projects" title="项目" subtitle="能点开看">
        <ProjectsSection v-reveal />
      </SectionShell>

      <SectionShell id="contact" title="联系" subtitle="欢迎交流合作 / 实习">
        <ContactSection v-reveal />
      </SectionShell>

      <SectionShell id="ai" title="AI 小助手" subtitle="可以和它交流">
        <AiAssistant v-reveal />
      </SectionShell>
    </main>


    <footer class="footer-fixed">
      <div class="container footer-inner">© {{ year }} · Built with Vue3 + TypeScript + CSS Animations</div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from "vue";
import AppHeader from "./components/AppHeader.vue";
import SectionShell from "./components/SectionShell.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import ExperienceSection from "./components/sections/ExperienceSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import ContactSection from "./components/sections/ContactSection.vue";
import AiAssistant from "./components/sections/AiAssistant.vue";
const UniverseBackground = defineAsyncComponent(() => import("./components/UniverseBackground.vue"));
const year = new Date().getFullYear();
</script>

<style scoped>
.main {
  padding-bottom: calc(44px + env(safe-area-inset-bottom));
}

.footer-fixed {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  justify-content: center;
  padding: 10px 0 calc(10px + env(safe-area-inset-bottom));
  background: rgba(5, 8, 20, 0.55);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--line);
}

.footer-inner {
  color: var(--muted);
  font-size: 13px;
  text-align: center;
}
</style>
