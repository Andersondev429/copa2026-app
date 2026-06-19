# Copa do Mundo 2026 — App

Aplicação web completa sobre a Copa FIFA 2026. Dados em tempo real via openfootball, tabelas por grupo, bolão interativo, escalação da Seleção Brasileira e painel administrativo.

**Stack:** FastAPI + SQLite (backend) · React 18 + Vite + Tailwind CSS (frontend)
**Linguagem da UI:** Português brasileiro
**Banco:** SQLite local, sem Docker, sem ORM

---

## Início Rápido

### Pré-requisitos

- Python 3.11+
- Node.js 18+
- Git

### 1. Clone o repositório

```bash
git clone <url-do-repo>
cd copa2026
```

### 2. Backend

```bash
cd backend

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
cp .env.example .env
# Edite .env e troque ADMIN_KEY por uma chave segura

# Criar banco, rodar migrations e seeds
python db/init.py

# Sincronizar com dados reais da Copa 2026 (openfootball)
python scripts/sync_openfootball.py

# Iniciar servidor (com reload automático em dev)
uvicorn main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev   # http://localhost:5173
```

---

## URLs

| Serviço | URL |
|---------|-----|
| Frontend (dev) | http://localhost:5173 |
| API | http://localhost:8000/api |
| Docs automáticos (Swagger) | http://localhost:8000/docs |
| Painel Admin | http://localhost:5173/admin |

---

## Variáveis de Ambiente

Arquivo: `backend/.env` (copie de `.env.example`)

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `DB_PATH` | `./db/copa2026.db` | Caminho do banco SQLite |
| `PORT` | `8000` | Porta do servidor backend |
| `ADMIN_KEY` | `admin-dev-key` | Chave para o header `X-Admin-Key` |

> **Nunca** deixe `ADMIN_KEY` com o valor padrão em produção.

---

## Scripts Úteis

### Banco de Dados

```bash
# Recriar banco do zero (APAGA TUDO)
python db/init.py --reset

# Rodar seeds sem recriar schema
python db/init.py --seed-only

# Sincronização completa com openfootball (recria jogos + atualiza placares)
python scripts/sync_openfootball.py

# Atualizar apenas placares (mais rápido, mantém dados existentes)
python scripts/sync_openfootball.py --apenas-placares
```

### Backup

```bash
# Backup manual (mantém os 7 mais recentes em backend/db/backups/)
python scripts/backup_db.py

# Backup mantendo os 14 mais recentes
python scripts/backup_db.py --keep 14
```

Para backup automático no Windows, adicione uma tarefa no Agendador de Tarefas:
```
Programa: python
Argumentos: C:\caminho\copa2026\backend\scripts\backup_db.py
Frequência: Diária
```

No Linux/macOS, adicione ao cron:
```bash
# Backup diário às 3h da manhã
0 3 * * * cd /caminho/copa2026 && python backend/scripts/backup_db.py
```

### Frontend

```bash
npm run dev      # Desenvolvimento com HMR
npm run build    # Build de produção (saída em frontend/dist/)
npm run preview  # Prévia do build de produção
```

---

## Sync Automático de Dados

O servidor backend sincroniza os placares automaticamente com o [openfootball/worldcup.json](https://github.com/openfootball/worldcup.json) **a cada 30 minutos** enquanto estiver rodando — sem configuração extra.

Fluxo ao iniciar o servidor:
1. Servidor sobe → aguarda 15 segundos
2. Primeiro sync automático (atualiza placares do openfootball)
3. A cada 30 minutos: novo sync em background

Para forçar um sync imediato pelo painel admin:
1. Acesse `/admin`, faça login com sua `ADMIN_KEY`
2. Clique no botão "Sincronizar agora"

---

## Painel Admin

Acesse `/admin` no frontend. Requer o valor de `ADMIN_KEY` definido no `.env`.

Funcionalidades:
- Listar todos os jogos com filtro por fase e busca por seleção
- Atualizar placar e status de qualquer jogo
- Adicionar e remover jogadores do elenco
- Forçar sync com openfootball

---

## Deploy em Produção (VPS/Servidor)

### Backend como serviço (systemd — Linux)

Crie `/etc/systemd/system/copa2026.service`:

```ini
[Unit]
Description=Copa 2026 API
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/copa2026/backend
Environment="PYTHONUTF8=1"
EnvironmentFile=/home/ubuntu/copa2026/backend/.env
ExecStart=/home/ubuntu/.venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable copa2026
sudo systemctl start copa2026
```

### Frontend com Nginx

Build de produção:
```bash
cd frontend && npm run build
# Arquivos estáticos gerados em frontend/dist/
```

Configuração mínima do Nginx (`/etc/nginx/sites-available/copa2026`):

```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    root /home/ubuntu/copa2026/frontend/dist;
    index index.html;

    # SPA: redireciona tudo para index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy para a API
    location /api {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/copa2026 /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### HTTPS com Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com
```

---

## Estrutura do Projeto

```
copa2026/
├── backend/
│   ├── app/
│   │   ├── config.py          # Variáveis de ambiente
│   │   ├── database.py        # Conexão SQLite (aiosqlite)
│   │   ├── scheduler.py       # Sync automático a cada 30 min
│   │   └── routes/            # Endpoints FastAPI
│   ├── db/
│   │   ├── migrations/        # SQL versionado
│   │   ├── seeds/             # Dados iniciais
│   │   ├── backups/           # Backups gerados pelo script
│   │   └── init.py            # Setup inicial do banco
│   ├── scripts/
│   │   ├── sync_openfootball.py  # Sync com dados reais
│   │   └── backup_db.py          # Backup do SQLite
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── pages/             # Páginas (rotas)
│   │   ├── hooks/             # Custom hooks
│   │   ├── store/             # Zustand (estado global)
│   │   └── utils/             # Utilitários (datas, flags, etc.)
│   ├── vite.config.js
│   └── tailwind.config.js
├── PRD.md
├── Tasks.md
├── Claude.md
└── README.md
```

---

## Fonte dos Dados

Os dados oficiais da Copa 2026 são obtidos de:
- **[openfootball/worldcup.json](https://github.com/openfootball/worldcup.json)** — Domínio público, sem chave de API
- Schedule, grupos, placares e resultados são atualizados neste repositório após cada jogo

---

## Licença

Uso pessoal / educacional. Dados da Copa FIFA 2026 são propriedade da FIFA.
