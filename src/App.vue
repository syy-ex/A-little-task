<template>
  <div>
    <AppHeader />

    <main>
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

    <Modal v-if="open" title="AI 助手" @close="() => { open = false; showFooter = true; }">
      <!-- Modal content -->
    </Modal>

    <footer v-if="showFooter" class="section">
      <div class="container" style="color: var(--muted); font-size: 13px;">
        © {{ year }} · Built with Vue3 + TypeScript + CSS Animations
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import AppHeader from "./components/AppHeader.vue";
import SectionShell from "./components/SectionShell.vue";
import HeroSection from "./components/sections/HeroSection.vue";
import AboutSection from "./components/sections/AboutSection.vue";
import SkillsSection from "./components/sections/SkillsSection.vue";
import ExperienceSection from "./components/sections/ExperienceSection.vue";
import ProjectsSection from "./components/sections/ProjectsSection.vue";
import ContactSection from "./components/sections/ContactSection.vue";
import AiAssistant from "./components/sections/AiAssistant.vue";
import { ref } from 'vue';

const year = new Date().getFullYear();
const showFooter = ref(true);
const open = ref(false);
</script>

<style scoped>
footer.section {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  text-align: center;
}
</style>
