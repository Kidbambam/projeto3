# Raspberry Pi deployment

Target layout:

- Database Pi: `sjo@192.168.1.207`
- Drupal + frontend Pi: `david@192.168.1.205`

The database is MariaDB on port `3306`. On `192.168.1.207`, an existing host MariaDB service was used because port `3306` was already occupied.
The frontend is served on `http://192.168.1.205:5173`.
Drupal is served on `http://192.168.1.205:8080`.

## 1. Database Pi

If the database Pi does not already have MariaDB on port `3306`, copy `deploy/db` to it, create `.env` from `.env.example`, then run:

```bash
docker compose up -d
```

If MariaDB already exists on the host, create the `drupal` database and grant access to `drupal` from `192.168.1.205`. Use the same database name, user, and password values in the Drupal/frontend `.env`.

## 2. Drupal + frontend Pi

Copy the project to the Drupal Raspberry Pi, create `deploy/drupal-frontend/.env` from `.env.example`, then build the React frontend:

```bash
cd frontend
npm ci
npm run build
```

Start Drupal and the frontend:

```bash
cd deploy/drupal-frontend
docker compose up -d
```

## 3. Useful checks

```bash
curl -i http://192.168.1.205:5173
curl -i http://192.168.1.205:8080
curl -i http://192.168.1.205/api/news
```
