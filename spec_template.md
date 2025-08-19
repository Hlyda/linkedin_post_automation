# Specification du projet

## 1. Objectif du projet

Nom : LinkedIn Post Generator

Description : 

une application web qui genere des post linkedin a partir dimage

Fonctionnalites principales
- Upload d'un screenshot
- L'utilisateur peut uploader une image (drag & drop, bouton ou copier-coller).
- Génération automatique d'un post LinkedIn
- L'application analyse l'image, extrait le texte, puis génère un post inspire par ce contenu.
- Choix du style decriture
- L'utilisateur peut choisir parmi plusieurs styles (professionnel, inspirant, humoristique, etc.).
Paraphrase et inspiration
Le post génère ne recopie pas le texte du screenshot, mais s'en inspire pour créer un contenu original.

---

## 2. Fonctionnalite principale 

Le projet doit se limiter seulement aux fonctionnalités les plus essentielles.

Questions a se poser :
- Quelle action principale réalise l'utilisateur ?
- Quelle est la contribution de l'intelligence artificielle ?
- Quel est le résultat attendu ?

---

## 3. Stack Technique

Technologies recommandées :

- Frontend : Next.js + TailwindCSS  
- Backend : API Routes (Next.js)  
- Conteneurisation : Dockerfile  
- IA (optionnelle) : OpenAI gpt-4o-mini
- Vision (optionnelle): OpenAI gpt-4o-mini 
- Base de donnees (optionnelle) : prisma + Supabase

Remarques :
- Chaque composant technique doit avoir une utilité claire, sinon il doit etre supprime.
- Eviter toute complexité non justifiée

---

## 4. Interface Utilisateur

- Interface simple et intuitive
- Design épuré
- Centree sur une action principale
- Responsive mobile/desktop

---

## 5. Conteneurisation

Le projet doit pouvoir étre lancé via un `Dockerfile` simple :

- Installation des dépendances
- Build de l'application
- Démarrage du serveur

---

## 6. Consignes d'implémentation

- Prioriser la simplicité
- Créer .env file avant de créer le fichier .gitignore
- Ne pas surconcevoir
- Construire un socle fonctionnel minimal avant toute extension