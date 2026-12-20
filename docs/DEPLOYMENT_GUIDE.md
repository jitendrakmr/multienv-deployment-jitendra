# Deployment Guide

## 1. Scope and architecture
This project runs a React single-page frontend served by Nginx, two Flask APIs (development and production), and MongoDB. Compose creates a private bridge network. Nginx is the public entry point and forwards `/api/dev/` to the development API and `/api/prod/` to the production API.

## 2. Prerequisites
- Linux, macOS, or Windows with WSL2
- Docker Engine/Desktop with Compose v2 (`docker compose`)
- Git, curl, and a browser
- Recommended local resources: 2 CPU cores, 4 GB RAM, 10 GB free disk

Verify:
```bash
docker --version
docker compose version
git --version
```

## 3. Get the project
```bash
git clone https://github.com/<YOUR-USERNAME>/multienv-deployment-jitendra.git
cd multienv-deployment-jitendra
```
If working from the supplied assessment repository, copy/merge the Docker and docs files into its root while preserving the frontend source.

## 4. Build and start
```bash
docker compose config
docker compose up -d --build
docker compose ps
```
First build can take several minutes while images and npm dependencies download.

## 5. URLs and ports
| Component | Host URL / Port | Purpose |
|---|---|---|
| Frontend dashboard | http://localhost:3000/ | React dashboard |
| Development UI | http://localhost:3000/dev | Dev ticket UI |
| Production UI | http://localhost:3000/prod | Prod ticket UI |
| Dev API through Nginx | http://localhost:3000/api/dev/tickets | Dev API |
| Prod API through Nginx | http://localhost:3000/api/prod/tickets | Prod API |
| MongoDB | internal only, `mongo:27017` | Database |

The Flask container ports 3001 and 3002 are internal to the Compose network. The assignment's requested direct host ports can be enabled by adding `ports: ["3001:3001"]` to `backend-dev` and `ports: ["3002:3002"]` to `backend-prod`; do this only for local testing. The recommended secure configuration keeps them private.

## 6. Test application
```bash
curl -i http://localhost:3000/health/frontend
curl -i http://localhost:3000/api/dev/tickets
curl -i http://localhost:3000/api/prod/tickets
```
Open `/dev`, create a ticket, refresh, mark it complete, and delete it. Repeat under `/prod`. The two databases are independent.

Automated smoke checks:
```bash
chmod +x scripts/*.sh
./scripts/test.sh
```

## 7. Logs and troubleshooting
```bash
docker compose logs --tail=100
docker compose logs -f backend-dev
docker compose logs -f backend-prod
docker compose logs -f frontend
docker compose logs -f mongo
```
Rebuild after source/config changes:
```bash
docker compose up -d --build
```
Stop without deleting database:
```bash
docker compose down
```
Delete containers and database volume (destructive):
```bash
docker compose down -v
```

## 8. EC2 deployment (optional)
Use an Ubuntu LTS EC2 instance. Suggested lab size: `t3.small` or larger (check current AWS pricing/availability). Attach a security group with:
- TCP 22 from your own public IP only (SSH)
- TCP 3000 from your own IP for assessment/demo
Do not expose 27017, 3001, or 3002 publicly. For a public production deployment, use HTTPS via a domain and reverse proxy/load balancer, authentication, backups, secret management, and restricted ingress.

Install Docker using the official Docker Engine instructions for the selected Ubuntu release. Then clone the repository and run the Compose commands above. Find the public address in the EC2 console and use `http://EC2-PUBLIC-IP:3000`.

## 9. Security notes
- Do not commit real `.env` files, passwords, or cloud keys.
- Use distinct database names for dev and prod.
- This assessment demo has no user authentication; do not expose it as a production service.
- Pin image and dependency versions and scan images before real production use.
