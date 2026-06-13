# Backend - Spotify Clone

Documentação completa da API do Backend

## 🚀 Getting Started

### Pré-requisitos
- Node.js v18+
- PostgreSQL v12+
- npm ou yarn

### Instalação

```bash
cd backend
npm install
cp .env.example .env
```

Configure o `.env` com suas credenciais:
```
DATABASE_URL="postgresql://user:password@localhost:5432/spotify_clone"
PORT=3000
JWT_SECRET=seu_token_super_secreto_aqui
NODE_ENV=development
```

### Inicializar Banco de Dados

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### Iniciar Servidor

```bash
# Modo desenvolvimento
npm run dev

# Modo produção
npm run build
npm start
```

Server rodará em: `http://localhost:3000`

---

## 📚 API Endpoints

### 🔐 Autenticação

#### POST `/api/auth/register`
Registrar um novo usuário

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "senha123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "username": "johndoe",
    "email": "john@example.com",
    "createdAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### POST `/api/auth/login`
Fazer login

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "senha123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "username": "johndoe",
    "email": "john@example.com",
    "createdAt": "2026-06-13T10:00:00Z"
  }
}
```

**Cookie:**
- Um cookie `token` seguro é salvo automaticamente

---

#### GET `/api/auth/me`
Obter dados do usuário autenticado

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "username": "johndoe",
    "email": "john@example.com",
    "bio": "Música lover",
    "avatarUrl": "https://...",
    "createdAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### POST `/api/auth/logout`
Fazer logout

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 📝 Posts (Feed Social)

#### POST `/api/posts`
Criar um novo post

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Adorei essa música nova! 🎵"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Post created successfully",
  "post": {
    "id": "uuid",
    "content": "Adorei essa música nova! 🎵",
    "userId": "uuid",
    "user": {
      "id": "uuid",
      "username": "johndoe",
      "avatarUrl": "https://..."
    },
    "_count": {
      "comments": 0,
      "likes": 0
    },
    "createdAt": "2026-06-13T10:00:00Z",
    "updatedAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### GET `/api/posts/feed`
Obter feed de posts

**Query Parameters:**
- `skip` (opcional, default: 0) - Número de posts para pular
- `take` (opcional, default: 20, max: 100) - Número de posts por página

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "content": "Post content...",
      "userId": "uuid",
      "user": {
        "id": "uuid",
        "username": "johndoe",
        "avatarUrl": "https://..."
      },
      "_count": {
        "comments": 5,
        "likes": 12
      },
      "createdAt": "2026-06-13T10:00:00Z",
      "updatedAt": "2026-06-13T10:00:00Z"
    }
  ],
  "pagination": {
    "skip": 0,
    "take": 20,
    "total": 150,
    "hasMore": true
  }
}
```

---

#### GET `/api/posts/:postId`
Obter detalhes de um post

**Response (200):**
```json
{
  "success": true,
  "post": {
    "id": "uuid",
    "content": "Post content...",
    "userId": "uuid",
    "user": {...},
    "comments": [
      {
        "id": "uuid",
        "content": "Nice!",
        "userId": "uuid",
        "user": {...},
        "createdAt": "2026-06-13T10:00:00Z",
        "updatedAt": "2026-06-13T10:00:00Z"
      }
    ],
    "likes": [
      {
        "userId": "uuid"
      }
    ],
    "_count": {
      "comments": 1,
      "likes": 1
    },
    "createdAt": "2026-06-13T10:00:00Z",
    "updatedAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### GET `/api/posts/user/:userId`
Obter posts de um usuário

**Query Parameters:**
- `skip` (opcional, default: 0)
- `take` (opcional, default: 20, max: 100)

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {...}
}
```

---

#### DELETE `/api/posts/:postId`
Deletar um post (requer autenticação)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

#### POST `/api/posts/:postId/like`
Curtir um post

**Headers:**
```
Authorization: Bearer <token>
```

**Response (201):**
```json
{
  "success": true,
  "message": "Post liked successfully"
}
```

---

#### DELETE `/api/posts/:postId/like`
Remover like de um post

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Like removed successfully"
}
```

---

#### POST `/api/posts/:postId/comments`
Criar um comentário em um post

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "Concordo com você!"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Comment created successfully",
  "comment": {
    "id": "uuid",
    "content": "Concordo com você!",
    "userId": "uuid",
    "postId": "uuid",
    "user": {...},
    "createdAt": "2026-06-13T10:00:00Z",
    "updatedAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### GET `/api/posts/:postId/comments`
Obter comentários de um post

**Query Parameters:**
- `skip` (opcional)
- `take` (opcional)

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {...}
}
```

---

#### DELETE `/api/posts/:postId/comments/:commentId`
Deletar um comentário

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Comment deleted successfully"
}
```

---

### 🎵 Áudio

#### POST `/api/audio`
Criar/upload de um novo áudio

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Blinding Lights",
  "artist": "The Weeknd",
  "album": "After Hours",
  "genre": "Synthwave",
  "duration": 200,
  "type": "MUSIC",
  "audioUrl": "https://example.com/audio.mp3",
  "coverUrl": "https://example.com/cover.jpg"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Audio created successfully",
  "audio": {
    "id": "uuid",
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "album": "After Hours",
    "genre": "Synthwave",
    "duration": 200,
    "type": "MUSIC",
    "audioUrl": "https://...",
    "coverUrl": "https://...",
    "views": 0,
    "createdAt": "2026-06-13T10:00:00Z",
    "updatedAt": "2026-06-13T10:00:00Z"
  }
}
```

---

#### GET `/api/audio`
Listar áudios

**Query Parameters:**
- `skip` (opcional, default: 0)
- `take` (opcional, default: 20, max: 100)
- `type` (opcional, MUSIC ou PODCAST)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Blinding Lights",
      "artist": "The Weeknd",
      ...
      "_count": {
        "likes": 125,
        "playlistItems": 3
      }
    }
  ],
  "pagination": {...}
}
```

---

#### GET `/api/audio/:audioId`
Obter detalhes de um áudio

**Response (200):**
```json
{
  "success": true,
  "audio": {
    "id": "uuid",
    "title": "Blinding Lights",
    ...
    "views": 501,
    "likes": [...],
    "playlistItems": [...],
    "_count": {
      "likes": 125,
      "playlistItems": 3
    }
  }
}
```

---

#### GET `/api/audio/type/:type`
Obter áudios por tipo

**Parameters:**
- `type` - MUSIC ou PODCAST

**Query Parameters:**
- `skip` (opcional)
- `take` (opcional)

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {...}
}
```

---

#### GET `/api/audio/search/query`
Buscar áudios

**Query Parameters:**
- `q` (obrigatório, mínimo 2 caracteres) - Termo de busca
- `skip` (opcional)
- `take` (opcional)

**Example:**
```
GET /api/audio/search/query?q=Blinding+Lights&skip=0&take=20
```

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {...}
}
```

---

#### GET `/api/audio/trending/popular`
Obter áudios mais populares

**Query Parameters:**
- `take` (opcional, default: 20, max: 100)

**Response (200):**
```json
{
  "success": true,
  "data": [...]
}
```

---

#### POST `/api/audio/:audioId/like`
Curtir um áudio

**Headers:**
```
Authorization: Bearer <token>
```

**Response (201):**
```json
{
  "success": true,
  "message": "Audio liked successfully"
}
```

---

#### DELETE `/api/audio/:audioId/like`
Remover like de um áudio

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Like removed successfully"
}
```

---

#### GET `/api/audio/user/liked`
Obter áudios curtidos pelo usuário

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `skip` (opcional)
- `take` (opcional)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "audio": {...},
      "createdAt": "..."
    }
  ],
  "pagination": {...}
}
```

---

## 🧪 Testando a API

### Com cURL

```bash
# Registrar
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "senha123"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "senha123"
  }'

# Criar post (substituir TOKEN)
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "content": "Adorei essa música!"
  }'

# Listar feed
curl http://localhost:3000/api/posts/feed
```

### Com Postman

1. Importe a collection em `docs/postman.json` (em breve)
2. Defina a variável `token` após fazer login
3. Teste os endpoints

---

## 🔒 Autenticação

### JWT Token
- Gerado no login
- Válido por 7 dias
- Salvo em cookie seguro (HttpOnly)

### Como usar:
```
Authorization: Bearer <seu_token_aqui>
```

Ou o cookie será usado automaticamente se salvo

---

## ⚠️ Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 400 | Bad Request - Validação falhou |
| 401 | Unauthorized - Token inválido/expirado |
| 403 | Forbidden - Sem permissão |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error |

---

## 🛠️ Variáveis de Ambiente

```env
# Banco de Dados
DATABASE_URL=postgresql://user:password@localhost:5432/spotify_clone

# Server
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# JWT
JWT_SECRET=seu_token_super_secreto
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5500

# Upload
MAX_FILE_SIZE=52428800

# Logs
LOG_LEVEL=info
```

---

## 📦 Dependências Principais

- **fastify** - Framework web
- **@fastify/jwt** - Autenticação JWT
- **@fastify/cors** - CORS
- **prisma** - ORM
- **bcryptjs** - Criptografia
- **zod** - Validação

---

## 🚀 Deploy

### Vercel
```bash
npm run build
```

### Railway/Render
```bash
npm run build
npm start
```

---

Desenvolvido com ❤️ usando TypeScript, Node.js e Fastify
