# Multi-Environment Ticket Management Deployment

Docker Compose deployment of a React ticket dashboard with independent Flask development and production APIs and MongoDB databases.

## Architecture
- `frontend`: React production build served by Nginx on host port **3000**
- `backend-dev`: Flask API on internal port **3001**
- `backend-prod`: Flask API on internal port **3002**
- `mongo`: MongoDB on internal port **27017**
- `multienv-net`: private Docker bridge network
- `mongo_data`: persistent MongoDB volume

## Quick start
Requirements: Docker Engine/Desktop and Docker Compose v2.

```bash
git clone https://github.com/<YOUR-USERNAME>/multienv-deployment-jitendra.git
cd multienv-deployment-jitendra
docker compose config
docker compose up -d --build
docker compose ps
```

Open:
- Dashboard: http://localhost:3000/
- Development: http://localhost:3000/dev
- Production: http://localhost:3000/prod

API checks:
```bash
curl http://localhost:3000/api/dev/tickets
curl http://localhost:3000/api/prod/tickets
curl http://localhost:3000/health/frontend
```

Run smoke tests:
```bash
chmod +x scripts/*.sh
./scripts/test.sh
```

## Environment isolation
The development API uses `tickets_dev`; production uses `tickets_prod`. Both are separate databases on the same MongoDB server. Do not put credentials in Git. The `.env.example` files document expected settings.

## Useful commands
```bash
docker compose ps
docker compose logs -f
docker compose logs -f backend-dev
docker compose logs -f backend-prod
docker compose up -d --build
docker compose down
```
To remove persistent database contents too (destructive):
```bash
docker compose down -v
```

## Documentation
- [Deployment guide](docs/DEPLOYMENT_GUIDE.md)
- [Infrastructure](docs/INFRASTRUCTURE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Testing and screenshot report](docs/TESTING_REPORT.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [VIVA questions](docs/VIVA_QUESTIONS.md)

## Evidence
Capture real screenshots after deployment and store them in `screenshots/`. Required filenames and what to capture are listed in `docs/TESTING_REPORT.md`. Never claim a test passed until it has been executed.

## Important notes
- Only port 3000 is published by default. Backend ports 3001/3002 and MongoDB 27017 remain private to the Compose network.
- If the assessor explicitly requires direct host access to backend ports, add `ports: ["3001:3001"]` and `ports: ["3002:3002"]` to the respective backend services, then rebuild.
- This is a learning/assessment setup, not a hardened public production deployment. Add TLS, authentication, secrets management, backups, and monitoring before real-world exposure.
