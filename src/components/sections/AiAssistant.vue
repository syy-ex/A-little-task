<template>
  <Card>
    <div style="display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
      <div>
        <strong>AI 个人介绍助手</strong>
        <div class="p" style="margin-top: 6px;">
          你可以问：我做过什么项目？我擅长什么？我为什么适合这个岗位？
        </div>
      </div>
      <BaseButton variant="ghost" @click="open = true">打开助手</BaseButton>
    </div>

    <Modal v-if="open" title="AI 助手" @close="open = false">
      <div ref="chatEl" class="chat">
        <div v-for="(m, idx) in messages" :key="idx" :class="['row', m.role]">
          <div :class="['bubble', m.role]" style="white-space: pre-wrap;">
            {{ m.content }}
          </div>
        </div>
        <div v-if="loading && messages[messages.length - 1]?.role !== 'assistant'" class="row assistant">
          <div class="bubble assistant">正在生成…</div>
        </div>
      </div>

      <form @submit.prevent="ask" class="composer">
        <textarea
          v-model="q"
          rows="2"
          placeholder="输入你的问题…（回车发送，Shift+Enter 换行）"
          @keydown.enter.exact.prevent="ask"
          style="
            padding: 10px 12px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.16);
            background: rgba(255, 255, 255, 0.06);
            color: var(--text);
            outline: none;
            resize: vertical;
          "
        />
        <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
          <BaseButton type="submit" :disabled="loading || !q.trim()">{{ loading ? "生成中…" : "发送" }}</BaseButton>
          <BaseButton variant="ghost" type="button" @click="clearChat">清空对话</BaseButton>
        </div>
      </form>
    </Modal>
  </Card>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from "vue";
import Card from "../ui/Card.vue";
import BaseButton from "../ui/BaseButton.vue";
import Modal from "../ui/Modal.vue";
import { profile } from "../../data/profile";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const open = ref(false);
const q = ref("");
const loading = ref(false);
const usedOnline = ref(false);
const chatEl = ref<HTMLElement | null>(null);
const messages = ref<ChatMessage[]>([
  {
    role: "assistant",
    content: "你好！我是你的作品集 AI 助手。你可以直接问我：做过什么项目？擅长什么？为什么适合岗位？"
  }
]);

function fill(text: string) {
  q.value = text;
}

function clearChat() {
  usedOnline.value = false;
  messages.value = [
    {
      role: "assistant",
      content: "已清空对话。"
    }
  ];
}

function offlineAnswer(question: string) {
  const topSkills = profile.skills
    .slice(0, 3)
    .map((s) => s.name)
    .join(" / ");
  const topProject = profile.projects[0]?.name ?? "（请在 profile.ts 填写）";

  if (question.includes("一句话")) {
    return `我叫${profile.name}，${profile.tagline}。`;
  }

  return (
    `我叫${profile.name}，定位是：${profile.tagline}\n\n` +
    `我擅长：${topSkills}\n` +
    `代表项目：${topProject}\n\n` +
    `我的工作方式：先做可演示版本 → 明确验收标准 → 再迭代优化体验与性能。`
  );
}

function scrollToBottom() {
  nextTick(() => {
    const el = chatEl.value;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  });
}

watch(open, (v) => {
  if (v) scrollToBottom();
});
watch(
  () => messages.value.length,
  () => scrollToBottom()
);

async function ask() {
  const question = q.value.trim();
  if (!question || loading.value) return;

  loading.value = true;
  messages.value.push({ role: "user", content: question });
  const context = messages.value.slice(-12);
  q.value = "";
  usedOnline.value = false;

  let assistantIndex = -1;
  let lastScrollAt = 0;

  const appendDelta = (delta: string) => {
    if (assistantIndex === -1) {
      messages.value.push({ role: "assistant", content: "" });
      assistantIndex = messages.value.length - 1;
    }
    messages.value[assistantIndex].content += delta;

    const now = Date.now();
    if (now - lastScrollAt > 80) {
      lastScrollAt = now;
      scrollToBottom();
    }
  };

  const typeText = async (text: string) => {
    const chars = Array.from(text);
    for (let i = 0; i < chars.length; i += 3) {
      appendDelta(chars.slice(i, i + 3).join(""));
      await new Promise((r) => setTimeout(r, 20));
    }
  };

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "text/event-stream"
      },
      body: JSON.stringify({ messages: context, profile, stream: true })
    });

    if (!res.ok) throw new Error("api not ready");

    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("text/event-stream")) {
      const reader = res.body?.getReader();
      if (!reader) throw new Error("no stream body");

      const decoder = new TextDecoder();
      let buffer = "";
      let finished = false;

      while (!finished) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        buffer = buffer.replace(/\r/g, "");

        let sepIndex = buffer.indexOf("\n\n");
        while (sepIndex !== -1) {
          const rawEvent = buffer.slice(0, sepIndex);
          buffer = buffer.slice(sepIndex + 2);

          const lines = rawEvent.split("\n");
          const dataLines: string[] = [];
          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            dataLines.push(line.slice(5).trimStart());
          }

          const data = dataLines.join("\n").trim();
          if (!data) {
            sepIndex = buffer.indexOf("\n\n");
            continue;
          }

          if (data === "[DONE]") {
            finished = true;
            break;
          }

          let json: { delta?: string; error?: string } | null = null;
          try {
            json = JSON.parse(data) as { delta?: string; error?: string };
          } catch {
            sepIndex = buffer.indexOf("\n\n");
            continue;
          }

          if (json?.error) throw new Error(json.error);
          if (json?.delta) appendDelta(json.delta);

          sepIndex = buffer.indexOf("\n\n");
        }
      }

      if (assistantIndex === -1) messages.value.push({ role: "assistant", content: "" });
      usedOnline.value = true;
      return;
    }

    const data = (await res.json()) as { answer?: string };
    messages.value.push({ role: "assistant", content: data.answer ?? "" });
    usedOnline.value = true;
  } catch (err) {
    const offline = offlineAnswer(question);
    if (assistantIndex !== -1 && messages.value[assistantIndex].content) {
      messages.value[assistantIndex].content += "\n\n（网络异常，回答可能不完整）";
      return;
    }
    await typeText(offline);
  } finally {
    loading.value = false;
    scrollToBottom();
  }
}
</script>

<style scoped>
.chat {
  max-height: 360px;
  overflow: auto;
  padding: 10px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  display: grid;
  gap: 10px;
}

.row {
  display: flex;
}
.row.user {
  justify-content: flex-end;
}
.row.assistant {
  justify-content: flex-start;
}

.bubble {
  max-width: min(560px, 100%);
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}
.bubble.assistant {
  background: rgba(255, 255, 255, 0.06);
}
.bubble.user {
  background: linear-gradient(
    135deg,
    rgba(var(--c-violet-rgb), 0.55),
    rgba(var(--c-cyan-rgb), 0.35)
  );
  border-color: rgba(255, 255, 255, 0.18);
}

.composer {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}
</style>
