# Architecture

```text
Browser
  |
  | HTTP :3000
  v
frontend (Nginx + built React SPA)
  |                         |
  | /api/dev/*              | /api/prod/*
  v                         v
backend-dev:3001          backend-prod:3002
  |                         |
  v                         v
MongoDB database           MongoDB database
tickets_dev                tickets_prod
             \             /
              mongo:27017
```

All services join the private `multienv-net` Docker bridge. The named `mongo_data` volume persists database files when containers are recreated. Nginx is the only service published to the host by default.
