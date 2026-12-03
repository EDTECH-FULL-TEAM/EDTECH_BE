# Deploy the API with Dokploy

Deploy `EDTECH_BE` as a **Dokploy Application** from its GitHub repository. Choose the **Dockerfile** build type, context `.`, and Dockerfile path `Dockerfile`. The image needs no build arguments or Compose file. Set the application container port to the value of `PORT` (the example uses `3000`). A public backend domain is unnecessary when the frontend proxies `/api/` over Dokploy's internal network.

Create a **MongoDB database** in Dokploy first. Copy its **Internal Connection URL** into the API application's `MONGODB_URI` runtime environment variable. This URL includes the Dokploy database host and credentials; do not use `localhost` inside the API container. Keep the database and API on a network they both share.

Copy the remaining runtime variables from [.env.example](.env.example) into Dokploy's Environment tab. Set `NODE_ENV=production`, generate a unique `AUTH_SECRET` of at least 32 characters, and set `PORT=3000`. Set `TRUST_PROXY_HOPS=2` when requests arrive through Dokploy's Traefik and the frontend Nginx proxy. Set `ADMIN_EMAILS` and `ADMIN_PASSWORD` if you want the first admin account created on startup. Keep the example's other tuning values unless you have a reason to change them.

The API exposes `/healthz`, which returns HTTP 200 after its MongoDB connection is ready. Deploy the database, then the API, then the frontend. The frontend's `API_HOST` must be this API application's internal service hostname as shown by Dokploy; its `API_PORT` must match `PORT` here.

Dokploy applications share `dokploy-network` by default. If you enable isolated networking, attach the API and frontend to the same network, and attach the MongoDB database to a network shared with the API. See [Dokploy networks](https://docs.dokploy.com/docs/core/networks) and [database connections](https://docs.dokploy.com/docs/core/databases/connection).
