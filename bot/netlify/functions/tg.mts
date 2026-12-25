import type { Config, Context } from "@netlify/functions"

// Бот-встречалка «Ерлан | Нейросети для бизнеса».
// Переменные: BOT_TOKEN (от @BotFather), TG_SECRET (любая длинная строка), ADMIN_ID (id Ерлана в Telegram).

const CHANNEL = "https://t.me/erlan_ai_kz"
const WHATSAPP = "https://wa.me/77773666265"

const tg = async (method: string, body: Record<string, unknown>) => {
  const token = Netlify.env.get("BOT_TOKEN")
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  })
  return r.json()
}

const who = (u: any) =>
  [u.first_name, u.last_name].filter(Boolean).join(" ") + (u.username ? ` (@${u.username})` : "") + ` #id${u.id}`

const notify = async (text: string) => {
  const admin = Netlify.env.get("ADMIN_ID")
  if (admin) await tg("sendMessage", { chat_id: admin, text })
}

const CHOICES: Record<string, string> = {
  biz: "У меня свой бизнес",
  work: "Работаю в компании",
  learn: "Хочу научиться",
  look: "Просто интересно",
}

export default async (req: Request, context: Context) => {
  const url = new URL(req.url)
  const secret = Netlify.env.get("TG_SECRET") || ""

  // Разовая настройка: открыть /api/setup?key=<TG_SECRET> в браузере.
  if (url.pathname.endsWith("/setup")) {
    if (!secret || url.searchParams.get("key") !== secret) return new Response("no", { status: 403 })
    const res = await tg("setWebhook", {
      url: `${url.origin}/api/tg`,
      secret_token: secret,
      allowed_updates: ["message", "callback_query"],
    })
    return Response.json(res)
  }

  if (req.method !== "POST") return new Response("ok")
  if (req.headers.get("x-telegram-bot-api-secret-token") !== secret) return new Response("no", { status: 403 })

  const upd: any = await req.json()
  const admin = Netlify.env.get("ADMIN_ID")

  // Нажатие кнопки «кто вы»
  if (upd.callback_query) {
    const q = upd.callback_query
    const choice = CHOICES[q.data] || q.data
    await tg("answerCallbackQuery", { callback_query_id: q.id })
    await tg("sendMessage", {
      chat_id: q.from.id,
      text:
        "Спасибо! Напишите сюда в двух словах, чем вы занимаетесь или что хотите поручить помощнику — Ерлан прочитает и ответит лично.\n\nА каждый день новое — в канале 👇",
      reply_markup: { inline_keyboard: [[{ text: "📢 Открыть канал", url: CHANNEL }]] },
    })
    await notify(`🟡 Новый человек: ${who(q.from)}\nВыбрал: ${choice}`)
    return new Response("ok")
  }

  const m = upd.message
  if (!m || !m.from) return new Response("ok")
  const text: string = m.text || m.caption || ""

  if (text === "/myid") {
    await tg("sendMessage", { chat_id: m.chat.id, text: `Ваш id: ${m.from.id}` })
    return new Response("ok")
  }

  // Ерлан отвечает человеку: ответ (reply) на уведомление с #id
  if (admin && String(m.from.id) === admin) {
    const src: string = m.reply_to_message?.text || ""
    const id = src.match(/#id(\d+)/)?.[1]
    if (id && text) {
      await tg("sendMessage", { chat_id: id, text })
      await tg("sendMessage", { chat_id: admin, text: "✅ Отправлено" })
    } else if (!text.startsWith("/start")) {
      await tg("sendMessage", {
        chat_id: admin,
        text: "Чтобы ответить человеку, нажмите «Ответить» на его сообщении от бота и напишите текст.",
      })
    }
    if (!text.startsWith("/start")) return new Response("ok")
  }

  if (text.startsWith("/start")) {
    const from = text.split(" ")[1] || ""
    await tg("sendMessage", {
      chat_id: m.chat.id,
      text:
        `Здравствуйте, ${m.from.first_name || ""}! 👋\n\nЯ помощник Ерлана. Не человек — зато без обеда работаю 🙂\n\nДержите обещанный подарок: «5 дел, которые нейросеть сделает за вас уже сегодня» — с готовыми фразами, просто копируйте.`,
    })
    await tg("sendDocument", {
      chat_id: m.chat.id,
      document: "https://dflowkz.com/tg/podarok.pdf",
      caption: "📎 Подарок от Ерлана",
    })
    await tg("sendMessage", {
      chat_id: m.chat.id,
      text: "Чтобы Ерлан подсказал именно вам — кто вы?",
      reply_markup: {
        inline_keyboard: [
          [{ text: CHOICES.biz, callback_data: "biz" }],
          [{ text: CHOICES.work, callback_data: "work" }],
          [{ text: CHOICES.learn, callback_data: "learn" }],
          [{ text: CHOICES.look, callback_data: "look" }],
        ],
      },
    })
    await notify(`🟢 Зашёл в бота: ${who(m.from)}${from ? `\nОткуда: ${from}` : ""}`)
    return new Response("ok")
  }

  // Любое другое сообщение — пересылаем Ерлану
  await notify(`💬 ${who(m.from)} пишет:\n${text || "[файл или голосовое]"}\n\n(нажмите «Ответить», чтобы ответить ему)`)
  if (!text && admin) await tg("forwardMessage", { chat_id: admin, from_chat_id: m.chat.id, message_id: m.message_id })
  await tg("sendMessage", {
    chat_id: m.chat.id,
    text: "Получил! Ерлан ответит лично. Если срочно — WhatsApp:",
    reply_markup: { inline_keyboard: [[{ text: "WhatsApp Ерлана", url: WHATSAPP }]] },
  })
  return new Response("ok")
}

export const config: Config = { path: ["/api/tg", "/api/setup"] }
