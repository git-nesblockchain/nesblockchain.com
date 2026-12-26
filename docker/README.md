# NESBlockchain multi-container

This local development stack uses an Nginx web gateway and the existing Node.js blockchain static site. It does not implement a blockchain node, database, wallet, authentication backend or Cloudflare Worker runtime. The separate society-in-crisis submodule is not included.

## Run

From the repository root on a machine with a working Docker Engine and Compose v2:

```sh
docker compose config --quiet
docker compose up -d --build
docker compose ps
```

Open http://localhost:8080/ and http://localhost:8080/blockchain/. The gateway binds only to localhost and the blockchain service is internal.

```sh
docker compose logs --tail=50
docker compose down
```

Only the repository's specified public website files are included in the build context. Do not put user files, credentials, database volumes, backups or private configuration into Git. Keep runtime data on an appropriate local disk separately. No production deployment is performed.
