// Worker do site: serve os arquivos estáticos e recebe o formulário de contato.
// Envia a mensagem pela Resend para contato@adrianojsfelix.com.br.
// Segredo necessário no Cloudflare: RESEND_API_KEY.

const TO = "contato@adrianojsfelix.com.br";
const FROM = "Site Adriano JS Felix <site@adrianojsfelix.com.br>";
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8" } });

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

export async function handleContact(request, env) {
  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
  const origin = request.headers.get("origin");
  if (origin && !/^https:\/\/(www\.)?adrianojsfelix\.com\.br$|\.workers\.dev$|^http:\/\/localhost(:\d+)?$/.test(origin)) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let data;
  try {
    const type = request.headers.get("content-type") || "";
    data = type.includes("application/json") ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }
  // Campo invisível: robôs preenchem, pessoas não.
  if (clean(data.site, 200)) return json({ ok: true });

  const nome = clean(data.nome, 120) || "Sem nome";
  const email = clean(data.email, 200);
  const mensagem = clean(data.mensagem, 5000);
  if (!EMAIL_RE.test(email) || mensagem.length < 2) return json({ ok: false, error: "fields" }, 400);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: "config" }, 500);

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Nova carta pelo site · ${nome}`,
      text: `Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}\n\n— Enviado pelo formulário de adrianojsfelix.com.br`,
    }),
  });
  if (!r.ok) return json({ ok: false, error: "send" }, 502);
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
