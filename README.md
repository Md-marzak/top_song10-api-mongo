# 🎵 top_song10-api-mongo

Application web qui récupère le **Top 10 des chansons iTunes** en temps réel et les stocke dans **MongoDB**, déployée manuellement avec **Docker**.

---

## 📋 Description

Ce projet utilise deux containers Docker créés et connectés manuellement via un réseau Docker personnalisé :

| Container | Image | Rôle |
|-----------|-------|------|
| `mongo` | `mongo:7` | Base de données — stocke les chansons |
| `topsongs` | `topsongs-app` | Serveur Node.js — récupère l'API iTunes et sert le frontend |

---

## 🛠️ Stack technique

- **Backend** : Node.js, Express, Axios, Mongoose
- **Base de données** : MongoDB 7
- **Frontend** : HTML / CSS / JavaScript vanilla
- **Conteneurisation** : Docker (sans Docker Compose)

---

## 📁 Structure du projet

```
topsongs-app/
├── server.js        # Serveur Express + logique API iTunes + MongoDB
├── index.html       # Interface frontend (style Spotify)
├── Dockerfile       # Image Docker pour l'application Node.js
└── package.json     # Dépendances Node.js
```

---

## 🚀 Lancer le projet

### Prérequis

- [Docker](https://www.docker.com/) installé

### Étapes

**1. Cloner le repo**
```bash
git clone https://github.com/ton-username/top_song10-api-mongo.git
cd top_song10-api-mongo
```

**2. Build l'image Docker**
```bash
docker build -t topsongs-app .
```

**3. Créer le réseau Docker**
```bash
docker network create topsongs-network
```

**4. Lancer le container MongoDB**
```bash
docker run -d --name mongo --network topsongs-network -p 27017:27017 mongo:7
```

**5. Lancer le container de l'application**
```bash
docker run -d --name topsongs --network topsongs-network -p 80:80 topsongs-app
```

**6. Ouvrir dans le navigateur**
```
http://localhost
```

---

## 🛑 Arrêter les containers

```bash
docker stop topsongs mongo
docker rm topsongs mongo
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
    │                      MongoDB (topsongs-network)
    │
    └──► GET /api/songs ──────► MongoDB (JSON)
```

Les deux containers communiquent via le réseau Docker **`topsongs-network`**.  
La connexion MongoDB dans `server.js` utilise le nom du container comme hostname :
```
mongodb://mongo:27017/musicDB
```

---

## 👤 Auteur

Projet réalisé dans le cadre d'un apprentissage Docker + Node.js + MongoDB.
