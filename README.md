# 🎵 Top Songs — iTunes × MongoDB

Application web qui récupère le **Top 10 des chansons iTunes** en temps réel et les stocke dans **MongoDB**, le tout déployé avec **Docker**.

---

## 📋 Description

Ce projet utilise deux containers Docker :

| Container | Rôle |
|-----------|------|
| `app` | Serveur Node.js — récupère les données depuis l'API iTunes et sert le frontend |
| `mongo` | Base de données MongoDB — stocke les chansons |

Le serveur Express interroge l'API RSS d'iTunes, parse le XML, sauvegarde les chansons dans MongoDB, puis renvoie les données au frontend.

---

## 🛠️ Stack technique

- **Backend** : Node.js, Express, Axios, Mongoose
- **Base de données** : MongoDB
- **Frontend** : HTML / CSS / JavaScript vanilla
- **Conteneurisation** : Docker

---

## 📁 Structure du projet

```
topsongs-app/
├── server.js        # Serveur Express + logique API iTunes + MongoDB
├── index.html       # Interface frontend (style Spotify)
├── Dockerfile       # Image Docker pour l'application Node.js
├── nginx.conf       # Config Nginx (proxy alternatif)
├── package.json     # Dépendances Node.js
└── node_modules/    # Modules installés
```

---

## 🚀 Lancer le projet

### Prérequis

- [Docker](https://www.docker.com/) installé
- [Docker Compose](https://docs.docker.com/compose/) installé

### Étapes

**1. Cloner le repo**
```bash
git clone https://github.com/ton-username/api-mongo-collector.git
cd api-mongo-collector
```

**2. Créer le fichier `docker-compose.yml`** à la racine du projet :
```yaml
version: '3'
services:
  mongo:
    image: mongo:6
    container_name: mongo
    ports:
      - "27017:27017"

  app:
    build: ./topsongs-app
    container_name: topsongs-app
    ports:
      - "80:80"
    depends_on:
      - mongo
```

**3. Lancer les containers**
```bash
docker-compose up --build
```

**4. Ouvrir dans le navigateur**
```
http://localhost
```

---

## 🔌 Endpoints API

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/topsongs` | Récupère le Top 10 iTunes, sauvegarde dans MongoDB, retourne le XML |
| `GET` | `/api/songs` | Retourne les chansons stockées dans MongoDB (JSON) |

---

## ⚙️ Fonctionnement

```
Navigateur
    │
    ▼
Express (port 80)
    │
    ├──► GET /api/topsongs ──► iTunes RSS API (XML)
    │                               │
    │                               ▼
    │                        Parse XML + Save
    │                               │
    │                               ▼
    │                          MongoDB
    │
    └──► GET /api/songs ──────► MongoDB (JSON)
```

---

## 📦 Variables d'environnement

Aucune variable d'environnement requise. La connexion MongoDB est configurée directement dans `server.js` :
```
mongodb://mongo:27017/musicDB
```

---

## 👤 Auteur

Projet réalisé dans le cadre d'un apprentissage Docker + Node.js + MongoDB.
