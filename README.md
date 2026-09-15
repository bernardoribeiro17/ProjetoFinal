# Gerenciador de Tarefas — Full Stack (TypeScript)

Stack:
- **Backend:** NestJS + TypeScript + TypeORM + PostgreSQL + JWT (login/cadastro)
- **Frontend:** React + TypeScript + Vite
- **Banco:** PostgreSQL
- **DevOps:** Docker, Docker Compose e Kubernetes

Funcionalidades: cadastro/login, CRUD de tarefas, status (Pendente / Em andamento / Concluída),
prioridade (Baixa/Média/Alta), data de vencimento, filtros por status/prioridade e dashboard
com contagem de tarefas.

## Estrutura

```
gerenciador-tarefas/
├── backend/          # API NestJS
├── frontend/         # SPA React
├── docker-compose.yml
└── k8s/              # Manifests Kubernetes
```

## Rodando com Docker Compose (mais simples)

Na raiz do projeto:

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend: http://localhost:3000
- Postgres: localhost:5432 (usuário/senha: postgres/postgres)

Para derrubar tudo (e apagar dados do banco):

```bash
docker compose down -v
```

## Rodando com Kubernetes

Os manifests estão em `k8s/`, numerados na ordem de aplicação.

### 1. Buildar as imagens

Se estiver usando **minikube**:

```bash
eval $(minikube docker-env)
docker build -t tarefas-backend:latest ./backend
docker build -t tarefas-frontend:latest ./frontend
```

Se estiver usando **kind**:

```bash
docker build -t tarefas-backend:latest ./backend
docker build -t tarefas-frontend:latest ./frontend
kind load docker-image tarefas-backend:latest
kind load docker-image tarefas-frontend:latest
```

> Se for enviar para um registro (Docker Hub, GHCR etc.), troque o campo `image:` nos arquivos
> `k8s/06-backend-deployment.yaml` e `k8s/08-frontend-deployment.yaml` pelo nome completo da
> imagem publicada (ex: `seu-usuario/tarefas-backend:latest`).

### 2. Aplicar os manifests

```bash
kubectl apply -f k8s/
```

Verifique se os pods subiram:

```bash
kubectl get pods -n gerenciador-tarefas
```

### 3. Acessar a aplicação

**Opção simples (sem Ingress), usando port-forward:**

```bash
kubectl port-forward -n gerenciador-tarefas svc/frontend 8080:80
kubectl port-forward -n gerenciador-tarefas svc/backend 3000:3000
```

Depois acesse http://localhost:8080

**Opção com Ingress:** requer um Ingress Controller instalado no cluster (ex: `ingress-nginx`).
O manifest `k8s/10-ingress.yaml` usa o host `tarefas.local` — adicione essa entrada no seu
`/etc/hosts` apontando para o IP do cluster/minikube, ou ajuste conforme seu ambiente.

### 4. Derrubar tudo

```bash
kubectl delete namespace gerenciador-tarefas
```

## Variáveis de ambiente

Veja `backend/.env.example` e `frontend/.env.example`. No Docker Compose e no Kubernetes essas
variáveis já são injetadas automaticamente (ConfigMap/Secret ou `environment:` no compose).

## Rodando localmente sem Docker (desenvolvimento)

Backend:
```bash
cd backend
npm install
cp .env.example .env   # ajuste se necessário (ex: DB_HOST=localhost)
npm run start:dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```
