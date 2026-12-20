# Testing and Evidence Report

> Fill in the date, machine details, results, and attach genuine screenshots after running the project. Do not mark a test passed until you have run it.

## Environment
- Date/time:
- OS:
- Docker version:
- Docker Compose version:
- Hostname / EC2 instance type:
- Repository commit:

## Test cases
| ID | Test | Command / action | Expected result | Actual result |
|---|---|---|---|---|
| T01 | Compose config validates | `docker compose config` | No configuration errors | Pending |
| T02 | All containers running | `docker compose ps` | frontend, backend-dev, backend-prod, mongo Up/healthy | Pending |
| T03 | Frontend health | `curl -i localhost:3000/health/frontend` | HTTP 200 | Pending |
| T04 | Dev API | `curl -i localhost:3000/api/dev/tickets` | HTTP 200, environment Development | Pending |
| T05 | Prod API | `curl -i localhost:3000/api/prod/tickets` | HTTP 200, environment Production | Pending |
| T06 | Dev ticket CRUD | Browser create/complete/delete | Operations succeed | Pending |
| T07 | Prod ticket CRUD | Browser create/complete/delete | Operations succeed | Pending |
| T08 | Data separation | Create different tickets in each env | Data not shared | Pending |
| T09 | Logs | `docker compose logs --tail=100` | No repeating fatal errors | Pending |

## Screenshot evidence
Save real screenshots in `screenshots/` using these names:
1. `01-docker-compose-ps.png` — terminal showing all containers and health.
2. `02-dashboard.png` — browser at `/`.
3. `03-development.png` — browser at `/dev` with a sample ticket.
4. `04-production.png` — browser at `/prod` with a different sample ticket.
5. `05-api-development.png` — browser/terminal showing dev JSON response.
6. `06-api-production.png` — browser/terminal showing prod JSON response.
7. `07-container-logs.png` — relevant logs.
8. `08-ec2-security-group.png` — only if EC2 is used; hide account identifiers.
9. `09-network-test.png` — curl smoke-test output.

## Result summary
- Overall status: Pending actual deployment
- Failed tests and corrective actions:
- Known limitations:
