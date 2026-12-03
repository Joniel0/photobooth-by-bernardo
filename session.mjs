import { getStore } from "@netlify/blobs";

const TTL_MS = 24 * 60 * 60 * 1000;
const MAX_BYTES = 5.5 * 1024 * 1024; // Netlify Functions request limit is ~6 MB
const ID_RE = /^[A-Za-z0-9]{8,16}$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export default async (req) => {
  const store = getStore("sessions");
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!ID_RE.test(id)) return json({ error: "Invalid id" }, 400);

  // ---- Partner opens the link: fetch the saved session ----
  if (req.method === "GET") {
    const rec = await store.get(id, { type: "json" });
    if (!rec) return json({ error: "Not found" }, 404);
    if (Date.now() - rec.data.createdAt >= TTL_MS) {
      await store.delete(id);
      return json({ error: "Expired" }, 410);
    }
    return json({ data: rec.data }); // token is never sent back
  }

  // ---- Creator saves / updates the session ----
  if (req.method === "PUT") {
    const token = req.headers.get("x-edit-token") || "";
    if (token.length < 16) return json({ error: "Missing token" }, 400);

    const raw = await req.text();
    if (raw.length > MAX_BYTES) return json({ error: "Too large" }, 413);

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return json({ error: "Bad JSON" }, 400);
    }

    const existing = await store.get(id, { type: "json" });
    if (existing && existing.token !== token) return json({ error: "Forbidden" }, 403);

    const now = Date.now();
    if (existing) {
      data.createdAt = existing.data.createdAt; // the 24h clock never resets
    } else if (!data.createdAt || data.createdAt > now + 60000 || now - data.createdAt > TTL_MS) {
      data.createdAt = now;
    }

    await store.setJSON(id, { token, data });
    return json({ ok: true });
  }

  return json({ error: "Method not allowed" }, 405);
};
