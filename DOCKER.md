# Local Docker development

Install Composer dependencies (including Laravel Sail) before starting Compose.
Copy `.env.example` to `.env` for a new checkout and set:

```dotenv
APP_URL=http://localhost:8080
APP_PORT=8080
WWWUSER=1000
WWWGROUP=1000
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=sail
DB_PASSWORD=password
REDIS_HOST=redis
```

For an existing MySQL volume, use the database name and credentials it was
initialized with. Changing `.env` does not change users or passwords in that
volume.

```powershell
docker compose up -d --build
docker compose exec laravel.test php artisan key:generate
docker compose exec laravel.test php artisan migrate
```

Generate the application key only on initial setup. Open http://localhost:8080.
Compose starts Vite automatically, installs locked JavaScript dependencies in
a Linux volume separate from Windows `node_modules`, and exposes port 5173.
The first start takes longer while dependencies install.

Do not also run `npm run dev` on Windows while the Compose `vite` service is
running. Both use port 5173 and can serve different assets through localhost.
If you want to run Vite on Windows instead, stop the Docker Vite service first
with `docker compose stop vite`, then run `npm run dev`.

```powershell
docker compose logs -f laravel.test vite
docker compose down
```

Stopping with `down` preserves the database. Avoid `down -v` unless you intend
to delete the stored data.
