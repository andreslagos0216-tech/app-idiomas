// api/tts.js
// Genera audio de voz con OpenAI. La clave vive solo en el servidor (variable de entorno).
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return res.status(500).json({ error: "Falta la clave OPENAI_API_KEY en el servidor" });
  }

  const body = req.body || {};
  const text = body.text;
  const voice = body.voice || "alloy";
  const speed = body.speed || 1.0;

  if (!text || typeof text !== "string" || text.length > 300) {
    return res.status(400).json({ error: "Texto no válido (máximo 300 caracteres)" });
  }

  try {
    const r = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: voice,
        input: text,
        speed: speed,
        response_format: "mp3",
      }),
    });

    if (!r.ok) {
      const detail = await r.text();
      return res.status(r.status).json({ error: "Error de OpenAI", detail: detail });
    }

    const buffer = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    return res.status(200).send(buffer);
  } catch (e) {
    return res.status(500).json({ error: "No se pudo generar el audio" });
  }
}
