# 🎵 Spotify Clone - Streaming de Áudio & Rede Social

Uma plataforma moderna de streaming de áudio e rede social inspirada no Spotify, construída com **Node.js + TypeScript + Fastify** no back-end e **HTML/CSS/JavaScript** no front-end.

## 🚀 Características

- ✨ Autenticação com JWT
- 🎵 Streaming de música e podcasts
- 👥 Rede social integrada (posts, comentários, likes)
- 🎧 Player de áudio
- ❤️ Sistema de favoritos
- 📊 Banco de dados PostgreSQL com Prisma ORM
- 🔒 Segurança com bcryptjs
- ⚡ Performance otimizada com Fastify

## 📁 Estrutura do Projeto

```
spotify-clone/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Controladores de rotas
│   │   ├── services/          # Lógica de negócio
│   │   ├── repositories/      # Acesso ao banco de dados
│   │   ├── routes/            # Definição de endpoints
│   │   ├── middlewares/       # Autenticação JWT
│   │   ├── types/             # Tipos TypeScript
│   │   └── server.ts          # Inicialização Fastify
│   ├── prisma/
│   │   └── schema.prisma      # Modelagem do banco de dados
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── .gitignore
└── frontend/
    ├── index.html             # Estrutura HTML
    ├── styles.css             # Estilos CSS
    ├── app.js                 # Lógica JavaScript
    └── .gitignore
```

## 🛠️ Tecnologias

### Backend
- **Node.js** + **TypeScript** - Runtime seguro
- **Fastify** - Framework web ultra-rápido
- **Prisma ORM** - Gerenciamento de banco de dados
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação segura
- **bcryptjs** - Criptografia de senhas
- **Zod** - Validação de schemas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilos responsivos
- **JavaScript Vanilla** - Interatividade
- **REST API** - Comunicação com backend

## 🚀 Começando

### Pré-requisitos
- Node.js (v18+)
- PostgreSQL (v12+)
- npm ou yarn

### Instalação

#### 1. Clone o repositório
```bash
git clone https://github.com/usoaleatorio1002-ux/spotify-clone.git
cd spotify-clone
```

#### 2. Configurar Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend/`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/spotify_clone"
PORT=3000
NODE_ENV=development
JWT_SECRET=sua_chave_secreta_super_segura
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5500
```

Inicialize o banco de dados:
```bash
npx prisma migrate dev --name init_spotify_schema
```

Inicie o servidor:
```bash
npm run dev
```

O backend estará rodando em: **http://localhost:3000**

#### 3. Configurar Frontend

Abra a pasta `frontend/` em um servidor local. Você pode usar:

```bash
cd frontend
# Usando Python
python -m http.server 5500

# Ou usando Node.js (http-server)
npx http-server -p 5500
```

O frontend estará em: **http://localhost:5500**

## 📚 Endpoints da API

### Autenticação
- `POST /auth/register` - Cadastro de novo usuário
- `POST /auth/login` - Login

### Áudio
- `GET /audio` - Listar todas as músicas/podcasts
- `GET /audio/:audioId` - Obter detalhes de uma música
- `GET /audio/type/:type` - Filtrar por tipo (MUSIC/PODCAST)
- `GET /audio/search/artist?artist=name` - Buscar por artista
- `POST /audio/:audioId/like` - Favoritar música (requer auth)
- `DELETE /audio/:audioId/like` - Remover de favoritos (requer auth)

### Posts (Social)
- `GET /posts/feed` - Listar feed social
- `GET /posts/user/:userId` - Posts de um usuário
- `POST /posts` - Criar novo post (requer auth)
- `DELETE /posts/:postId` - Deletar post (requer auth)
- `POST /posts/:postId/like` - Curtir post (requer auth)
- `POST /posts/:postId/comments` - Comentar em post (requer auth)

## 🗄️ Modelagem do Banco de Dados

```prisma
User
  ├── posts (Post[])
  ├── comments (Comment[])
  ├── likes (Like[])
  └── likedAudios (AudioLike[])

Audio
  ├── playlistItems (PlaylistItem[])
  └── likes (AudioLike[])

Post
  ├── user (User)
  ├── comments (Comment[])
  └── likes (Like[])
```

## 📖 Documentação Prisma

Para visualizar e gerenciar o banco de dados:
```bash
cd backend
npx prisma studio
```

## 🔐 Segurança

- Senhas criptografadas com bcryptjs
- JWT para autenticação stateless
- CORS configurado
- Validação com Zod
- Cascade delete para integridade referencial

## 🚀 Deployment

### Backend (Vercel, Railway, Render)
```bash
npm run build
npm start
```

### Frontend (Vercel, Netlify, GitHub Pages)
Simples deploy de arquivos estáticos. Atualize `API_BASE_URL` em `app.js` com a URL do backend em produção.

## 📝 Próximos Passos

- [ ] Upload de arquivos de áudio
- [ ] Sistema de playlists dinâmicas
- [ ] Recomendações personalizadas
- [ ] Notificações em tempo real (WebSocket)
- [ ] Teste de integração e unitários
- [ ] Documentação Swagger/OpenAPI
- [ ] Dashboard de administrador

## 🤝 Contribuindo

1. Faça um Fork
2. Crie uma branch para sua feature (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

**SoundWave** - Uma plataforma de streaming moderno

---

Desenvolvido com ❤️ usando TypeScript, Node.js e Fastify