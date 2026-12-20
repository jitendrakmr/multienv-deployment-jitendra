# Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Port 3000 already allocated | Another process uses port | Stop it or change host mapping to `3005:80` |
| Frontend shows API error | Backend unhealthy or proxy path wrong | Check `docker compose ps`, Nginx config, and backend logs |
| Mongo connection refused | Mongo still starting or URI wrong | Wait for health check; confirm URI uses hostname `mongo`, not localhost |
| Build fails on npm | Registry/network issue or lockfile mismatch | Check internet/DNS; rerun build |
| Flask container exits | Missing env var or Python dependency | Inspect `docker compose logs backend-dev` |
| Empty ticket list | No records yet | Create a ticket in that environment |
| Changes not visible | Old image still running | `docker compose up -d --build` |
| Browser route 404 | SPA fallback not configured | Verify `try_files $uri $uri/ /index.html;` in Nginx |

Useful diagnostics:
```bash
docker compose ps
docker compose config
docker compose logs --tail=150
docker network inspect multienv-deployment-jitendra_multienv-net
docker volume ls
```
