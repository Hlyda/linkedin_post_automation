import OpenAI from "openai";

export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export function styleToTone(style: string): string {
  switch (style) {
    case "pro":
      return "professionnel, concis, orienté valeur business";
    case "insp":
      return "inspirant, narratif, positif";
    case "humor":
      return "léger, humoristique, tout en restant professionnel";
    default:
      return "professionnel";
  }
}
