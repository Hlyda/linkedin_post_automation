import { NextRequest, NextResponse } from "next/server";
import { openai, styleToTone } from "@/lib/openai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("image");
    const style = String(form.get("style") || "pro");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Image manquante" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    // Call GPT-4o-mini with image + instruction
    const tone = styleToTone(style);

    const prompt = `Tu es un expert LinkedIn. À partir de l'image fournie (texte OCR implicite), génère un post original et inspiré, sans copier mot à mot.\n\nContraintes:\n- Ton: ${tone}\n- 120 à 220 mots\n- Hook d'ouverture fort\n- 1 à 2 paragraphes max + puces si pertinent\n- Appel à l'action léger\n- 3 à 5 hashtags pertinents (fr)\n`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: { url: `data:${file.type};base64,${base64}` },
            },
          ],
        },
      ],
      temperature: 0.9,
    });

    const post = response.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ post });
  } catch (err: any) {
    console.error(err);
    const msg = err?.message || "Erreur serveur";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
