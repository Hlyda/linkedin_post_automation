# LinkedIn Post Generator

Une application Next.js minimaliste pour générer des posts LinkedIn à partir d'une image (screenshot) via OpenAI GPT-4o-mini.

## Lancer en local

1. Pré-requis: Node.js 18+ (recommandé 20)
2. Copier votre clé dans `.env`:

```
OPENAI_API_KEY=sk-...
NEXT_TELEMETRY_DISABLED=1
```

3. Installer et démarrer:

```
npm install
npm run dev
```

Ouvrez http://localhost:3000

## Build Docker

```
docker build -t linkedin-post-gen .
docker run -p 3000:3000 --env-file .env linkedin-post-gen
```

## Notes
- UI: upload image (drag/drop, bouton, collage), choix de style, génération du post.
- API: `/api/generate` appelle OpenAI `gpt-4o-mini` avec l'image.
- Priorité à la simplicité; pas de DB.
