// Supabase Edge Function: submit-message
// Paste into the existing function index.ts and redeploy.
import { createClient } from "npm:@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers });
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers });
  try {
    if (req.method === "GET") {
      const { data, error } = await supabase.from("anniversary_messages")
        .select("id,name,message,created_at")
        .order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return json({ messages: data ?? [] });
    }
    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) return json({ error: "JSON required" }, 415);
    const raw = await req.text();
    if (raw.length > 6000) return json({ error: "Request too large" }, 413);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: "Invalid JSON" }, 400); }
    if (!body || typeof body.name !== "string" || typeof body.message !== "string")
      return json({ error: "名字和留言必须是文字" }, 400);
    const name = body.name.trim(), message = body.message.trim();
    if (name.length < 1 || name.length > 30 || message.length < 1 || message.length > 1000)
      return json({ error: "名字或留言长度不符合要求" }, 400);
    const { error } = await supabase.from("anniversary_messages").insert({ name, message });
    if (error) throw error;
    return json({ success: true });
  } catch (error) {
    console.error("Message function error:", error);
    return json({ error: "服务暂时不可用" }, 500);
  }
});
