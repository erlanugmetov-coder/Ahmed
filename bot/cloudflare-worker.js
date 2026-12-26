// Бот-встречалка «Ерлан | Нейросети для бизнеса». Cloudflare Worker.
// Переменные: BOT_TOKEN (секрет, от @BotFather), ADMIN_ID (id Ерлана в Telegram).
// После ввода токена один раз открыть в браузере /api/setup
import { env } from "cloudflare:workers"

const CHANNEL = "https://t.me/erlan_ai_kz"
const WHATSAPP = "https://wa.me/77773666265"
const GIFT = "https://dflowkz.com/podarok/"

const tg = async (method, body) => {
  const token = env.BOT_TOKEN
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  })
  return r.json()
}

const who = (u) =>
  [u.first_name, u.last_name].filter(Boolean).join(" ") + (u.username ? ` (@${u.username})` : "") + ` #id${u.id}`

const notify = async (text) => {
  const admin = (env.ADMIN_ID || "").trim()
  if (admin) await tg("sendMessage", { chat_id: admin, text })
}

const CHOICES = {
  biz: "У меня свой бизнес",
  work: "Работаю в компании",
  learn: "Хочу научиться",
  look: "Просто интересно",
}

const giftButton = { text: "🎁 Открыть подарок", url: GIFT }

// Пароль между Telegram и ботом считается из токена, вводить его не нужно.
const makeSecret = async () => {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("tg-hook:" + env.BOT_TOKEN))
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("")
}

const handle = async (req) => {
  const url = new URL(req.url)
  if (!env.BOT_TOKEN) return new Response("BOT_TOKEN is not set", { status: 503 })
  const secret = await makeSecret()

  if (url.pathname.endsWith("/setup")) {
    const res = await tg("setWebhook", {
      url: `${url.origin}/api/tg`,
      secret_token: secret,
      allowed_updates: ["message", "callback_query"],
    })
    return Response.json(res)
  }

  if (req.method !== "POST") return new Response("ok")
  if (req.headers.get("x-telegram-bot-api-secret-token") !== secret) return new Response("no", { status: 403 })

  const upd = await req.json()
  const admin = (env.ADMIN_ID || "").trim()

  // Нажатие кнопки «кто вы»
  if (upd.callback_query) {
    const q = upd.callback_query
    const choice = CHOICES[q.data] || q.data
    await tg("answerCallbackQuery", { callback_query_id: q.id })
    await tg("sendMessage", {
      chat_id: q.from.id,
      text:
        "Спасибо! Напишите сюда в двух словах, чем вы занимаетесь или чему хотите научиться — Ерлан прочитает и ответит лично.\n\nНовое — в канале 👇",
      reply_markup: { inline_keyboard: [[{ text: "📢 Открыть канал", url: CHANNEL }], [giftButton]] },
    })
    await notify(`🟡 Новый человек: ${who(q.from)}\nВыбрал: ${choice}`)
    return new Response("ok")
  }

  const m = upd.message
  if (!m || !m.from) return new Response("ok")
  const text = m.text || m.caption || ""

  if (text === "/myid") {
    await tg("sendMessage", { chat_id: m.chat.id, text: `Ваш id: ${m.from.id}` })
    return new Response("ok")
  }

  // Ерлан отвечает человеку: ответ (reply) на уведомление с #id
  if (admin && String(m.from.id) === admin) {
    const src = m.reply_to_message?.text || ""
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
        `Здравствуйте, ${m.from.first_name || ""}! 👋\n\nЯ помощник Ерлана. Не человек — зато без обеда работаю 🙂\n\nДля вас подарок — маленькое путешествие о мечтах и о том, что учиться никогда не поздно. Нажмите на кнопку 👇`,
      reply_markup: { inline_keyboard: [[giftButton]] },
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
    reply_markup: { inline_keyboard: [[{ text: "WhatsApp Ерлана", url: WHATSAPP }], [giftButton]] },
  })
  return new Response("ok")
}

export default { fetch: handle }
