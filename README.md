# Clé & Pierre — Site vitrine immobilier

Site vitrine statique (HTML/CSS/JS vanilla) avec une fonction serverless Vercel qui relaie le chatbot vers un workflow n8n.

## Structure

```
index.html
css/style.css
js/main.js
robots.txt        ← règles crawl + lien sitemap
sitemap.xml       ← sitemap racine
api/chat.js        ← fonction serverless Vercel (Node), relaie messages + prospectData vers n8n
api/estimation.js  ← fonction serverless Vercel (Node), relaie le formulaire d'estimation vers n8n
```

Le formulaire d'estimation envoie `{ type, arrondissement, surface }` à `/api/estimation`, qui transmet vers le webhook n8n `cle-et-pierre-estimation` (URL en dur dans le fichier). En cas d'échec, le formulaire affiche un message d'erreur ; en cas de succès, le message de confirmation « Un de nos agents vous contacte sous 24h ».

Le chatbot envoie `{ messages, sessionId, prospectData }` à `/api/chat`, qui transmet le tout à un webhook n8n (`process.env.N8N_WEBHOOK_URL`). Le workflow n8n doit répondre avec un JSON `{ reply: "...", updateProspect: { ... } }` — `reply` est affiché dans le chat, `updateProspect` est fusionné dans `prospectData` côté client pour qualifier le prospect au fil de la conversation.

## Déploiement sur Vercel

1. Installer le CLI (recommandé) : `npm i -g vercel`
2. Depuis ce dossier : `vercel` (preview) ou `vercel --prod` (production)
3. Définir la variable d'environnement `N8N_WEBHOOK_URL` (l'URL du webhook de production du workflow n8n) via `vercel env add N8N_WEBHOOK_URL`, ou dans Project → Settings → Environment Variables sur vercel.com

Sans cette variable, le site fonctionne normalement (catalogue, recherche, estimation) mais le chatbot répond avec le message de repli technique ("Je rencontre une difficulté technique...").

## Développement local

Avec le CLI Vercel (pour tester `/api/chat` en local) :
```
vercel dev
```

Sans CLI, pour prévisualiser uniquement le front (le chatbot ne fonctionnera pas) :
```
npx serve .
```
