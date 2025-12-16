import type { VercelRequest, VercelResponse } from "@vercel/node";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Payload = {
  question?: string;
  messages?: ChatMessage[];
  profile?: unknown;
};

type DeepSeekChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

function getPayload(req: VercelRequest): Payload {
  const body = req.body ?? {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as Payload;
    } catch {
      return {};
    }
  }
  return body as Payload;
}

function normalizeMessages(payload: Payload): { messages: ChatMessage[]; lastQuestion: string } {
  const out: ChatMessage[] = [];
  const raw = Array.isArray(payload.messages) ? payload.messages : [];

  for (const m of raw.slice(-20)) {
    if (!m || typeof m !== "object") continue;
    if (m.role !== "user" && m.role !== "assistant") continue;
    if (typeof m.content !== "string") continue;
    const content = m.content.trim();
    if (!content) continue;
    out.push({ role: m.role, content });
  }

  const q = (payload.question ?? "").trim();
  if (out.length === 0 && q) out.push({ role: "user", content: q });

  const lastUser = [...out].reverse().find((m) => m.role === "user")?.content ?? "";
  return { messages: out, lastQuestion: lastUser };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const payload = getPayload(req);
  const profile = payload.profile;
  const { messages, lastQuestion } = normalizeMessages(payload);
  if (!lastQuestion) return res.status(400).json({ error: "Missing question" });

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;

  if (!apiKey) {
    const answer =
      `（离线演示）\n\n你问：${lastQuestion}\n\n` +
      `我会把需求拆成：目标/边界/验收标准，然后用 Vue3 + TS 快速做出可演示版本，再根据反馈迭代。\n` +
      `（提示：在 Vercel 配置 DEEPSEEK_API_KEY 可开启在线模式）`;
    return res.status(200).json({ answer });
  }

  const baseUrl = (process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").replace(/\/$/, "");
  const model = process.env.DEEPSEEK_MODEL || "deepseek-chat";

  const systemPrompt =
    `你是一个个人作品集网站的面向幻辰面试官的 AI 助手，请基于“profile”回答用户问题。\n` +
    `要求：用中文回答；尽量简洁；不要编造 profile 中不存在的信息；不知道就直说。\n\n` +
    `profile(JSON)：${JSON.stringify(profile)}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        stream: false,
        temperature: 0.4,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages
        ]
      }),
      signal: controller.signal
    });

    const raw = await upstream.text();
    if (!upstream.ok) {
      let detail = `Upstream error (${upstream.status})`;
      try {
        const json = JSON.parse(raw) as DeepSeekChatCompletionResponse;
        detail = json.error?.message || detail;
      } catch {
        // ignore
      }
      return res.status(502).json({ error: "DeepSeek API 请求失败", detail });
    }

    let data: DeepSeekChatCompletionResponse | null = null;
    try {
      data = JSON.parse(raw) as DeepSeekChatCompletionResponse;
    } catch {
      return res.status(502).json({ error: "DeepSeek 返回了非 JSON 响应" });
    }

    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) return res.status(502).json({ error: "DeepSeek 返回内容为空" });

    return res.status(200).json({ answer });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown error";
    return res.status(502).json({ error: "DeepSeek API 调用异常", detail });
  } finally {
    clearTimeout(timeout);
  }
}
