exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { statusCode: 503, body: JSON.stringify({ error: "AI_NOT_CONFIGURED" }) };
  try {
    const input = JSON.parse(event.body || "{}");
    const allowed = ["sport","role","level","duration","goal","frequency","equipment","group","constraints","focus"];
    const brief = Object.fromEntries(allowed.map(k => [k, input[k] ?? ""]));
    const prompt = `Tu es un assistant de préparation sportive prudent et structuré. Génère une proposition de séance dans la langue française à partir de ces besoins : ${JSON.stringify(brief)}.
Règles : ne pose pas de diagnostic médical; ne prescris pas de rééducation; respecte les contraintes; si une information essentielle manque, indique les hypothèses; propose des options adaptées au niveau; évite les charges ou volumes extrêmes; inclus échauffement, corps de séance, retour au calme et points de vigilance. Pour les mineurs, privilégie la sécurité, la progressivité, la supervision et des consignes adaptées à l'âge. Ne garantis aucun résultat. Retourne UNIQUEMENT un JSON valide avec cette forme :
{"title":"...","introduction":"...","parts":[{"name":"...","duration":"...","exercises":[{"name":"...","details":"...","coaching":"..."}]}],"adaptations":"...","cooldown":"..."}`;
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.6 } })
    });
    if (!response.ok) {
      let apiError = {};
      try { apiError = await response.json(); } catch (_) {}
      const message = apiError.error?.message || `Gemini API returned HTTP ${response.status}`;
      return { statusCode: response.status === 401 || response.status === 403 ? 502 : 502,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        body: JSON.stringify({ error: "GEMINI_API_ERROR", message }) };
    }
    const payload = await response.json();
    const raw = payload.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) throw new Error("Empty AI response");
    const result = JSON.parse(raw);
    if (!result.title || !Array.isArray(result.parts)) throw new Error("Invalid AI structure");
    return { statusCode: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(result) };
  } catch (error) {
    return { statusCode: 502, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify({ error: "GENERATION_FAILED", message: error?.message || "Unexpected generation error" }) };
  }
};
