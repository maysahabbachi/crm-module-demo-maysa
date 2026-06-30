# Module de Suivi CRM — Démo Commerciale

Ce dépôt contient un mini-module de CRM complet permettant le suivi des opportunités commerciales internes pour des clients de type **Entreprises** ou **Particuliers**. Le projet est structuré de manière robuste afin de répondre aux exigences métiers et techniques du test technique.

---

## 🛠️ Stack Technique

- **Backend :** NestJS, TypeScript, validation stricte avec `class-validator` et `class-transformer`
- **Frontend :** Next.js 15 (App Router), Tailwind CSS
- **Base de données & ORM :** PostgreSQL (Docker) + Prisma

---

## 🚀 Lancement Local 

### 1. Prérequis

Assurez-vous d'avoir installé les outils suivants :

- Docker Desktop
- Git
- Node.js (LTS v20+)

---

### 2. Démarrer la base de données

À la racine du projet, lancez PostgreSQL avec Docker :

```bash
docker-compose up -d
```

---

### 3. Configuration et lancement du Backend

Ouvrez un terminal et exécutez les commandes suivantes :

```bash
cd backend

npm install

npx prisma migrate dev --name init

npm run start:dev
```

Le serveur API sera disponible à l'adresse :

- **Backend API :** http://localhost:4000

---

### 4. Lancement du Frontend

Ouvrez un second terminal puis exécutez :

```bash
cd frontend

npm install

npm run dev
```

L'application sera accessible à l'adresse :

- **Frontend :** http://localhost:3000

---

## ⚙️ Injection Automatique des Données (Seeding)

Afin de faciliter l'évaluation de l'application, un script de **seed** est fourni. Il crée automatiquement :

- des clients **Entreprise** et **Particulier**
- plusieurs opportunités
- des opportunités **gagnées**
- des opportunités **en retard (OVERDUE)**
- des opportunités **stagnantes**

Depuis le dossier **backend**, exécutez :

```bash
npx prisma db seed
```

Une fois le script terminé, rechargez l'application :

- http://localhost:3000

Vous pourrez immédiatement tester les fonctionnalités de recherche, filtres, pagination et les indicateurs visuels (ex. : **⚠️ OVERDUE**).

---

## 🌐 Services

| Service | URL |
|----------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000 |
| Prisma Studio | http://localhost:5555 |

Pour ouvrir Prisma Studio :

```bash
cd backend

npx prisma studio
```

---

## 📂 Structure du Dépôt

```text
.
├── backend/
│   ├── src/
│   │   ├── clients/           # Gestion des clients
│   │   └── opportunities/     # Gestion des opportunités
│   └── prisma/                # Schéma, migrations et seed
│
├── frontend/
│   └── app/                   # Interface Next.js
│
├── DECISIONS.md               # Choix techniques et arbitrages
├── docker-compose.yml         # PostgreSQL
└── README.md                  # Documentation du projet
```

---

## ✅ Fonctionnalités

- Gestion des clients (Entreprise / Particulier)
- Création et gestion des opportunités
- Recherche
- Filtres
- Pagination
- Tableau de bord
- Détection automatique des opportunités en retard
- Validation des données côté backend
- API REST avec NestJS
- Interface moderne avec Next.js et Tailwind CSS