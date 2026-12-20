# Infrastructure Specification

## Local environment
| Item | Specification |
|---|---|
| Runtime | Docker Engine + Docker Compose v2 |
| Containers | frontend (Nginx), backend-dev (Flask), backend-prod (Flask), mongo |
| Network | user-defined bridge network `multienv-net` |
| Storage | named volume `mongo_data` |
| Exposed host port | TCP 3000 |
| Internal service ports | 3001, 3002, 27017 |

## Network flow
Browser -> host TCP/3000 -> Nginx frontend -> `backend-dev:3001` or `backend-prod:3002` -> `mongo:27017`.

Compose service names are DNS names on the shared bridge network. Containers should not use `localhost` to reach another container.

## EC2 security group (if used)
Inbound: SSH/22 from administrator IP; TCP/3000 from evaluator IP. Keep database and backend ports private. Outbound: allow required package/image downloads (or organization-approved egress).

## Assumptions
- Local assessment is acceptable; EC2 is optional per brief.
- The app needs MongoDB because the supplied Flask code imports Flask-PyMongo.
- Development and production data are isolated by database name.
- The frontend is React, as confirmed by its package manifest and React Router source.
- This deployment is a demonstration environment, not hardened internet-facing production.
