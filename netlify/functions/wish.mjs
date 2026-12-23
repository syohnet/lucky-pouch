import { getStore } from "@netlify/blobs";

const MAX_TEXT = 200;
const MAX_NAME = 20;

// 아직 쪽지가 하나도 없을 때 보여 줄 기본 덕담
const FALLBACK = [
  { text: "새해에는 하시는 일마다 술술 풀리기를 바랍니다.", name: "복주머니" },
  { text: "건강하고 웃을 일 많은 한 해 보내세요.", name: "복주머니" },
  { text: "올해 못 이룬 꿈, 새해에는 꼭 이루시길!", name: "복주머니" },
];

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default async (req) => {
  const store = getStore("wishes");

  if (req.method === "GET") {
    const { blobs } = await store.list();
    if (blobs.length === 0) return json(pick(FALLBACK));
    const exclude = new URL(req.url).searchParams.get("exclude");
    const pool = blobs.length > 1 ? blobs.filter((b) => b.key !== exclude) : blobs;
    const key = pick(pool).key;
    const wish = await store.get(key, { type: "json" });
    if (!wish) return json(pick(FALLBACK));
    return json({ id: key, text: wish.text, name: wish.name });
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "잘못된 요청입니다." }, 400);
    }
    const text = String(body.text ?? "").trim();
    const name = String(body.name ?? "").trim() || "익명";
    if (!text) return json({ error: "덕담을 적어 주세요." }, 400);
    if (text.length > MAX_TEXT) return json({ error: `덕담은 ${MAX_TEXT}자까지 적을 수 있습니다.` }, 400);
    if (name.length > MAX_NAME) return json({ error: `이름은 ${MAX_NAME}자까지 적을 수 있습니다.` }, 400);

    const key = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    await store.setJSON(key, { text, name, createdAt: new Date().toISOString() });
    return json({ ok: true, id: key }, 201);
  }

  return json({ error: "Method Not Allowed" }, 405);
};

export const config = { path: "/api/wish" };
