# Run with Laragon

Use PHP 8.2 or newer, MySQL, Composer, and Node.js with npm. Start Apache and MySQL in Laragon.

## This machine

Open http://booking-visit-camsur.localhost. The Apache virtual host in
`C:\laragon\etc\apache2\sites-enabled\booking-visit-camsur.test.conf` points to
`D:/visit-camsur-web/booking-visit-camsur/public`. The `.localhost` address needs no Windows hosts entry.

The local `.env` uses Laragon MySQL at `127.0.0.1:3306`, database
`booking_visit_camsur`, and `INERTIA_SSR_ENABLED=false`. This database starts empty;
existing databases are not imported. Public booking content still uses the external admin API.

## Set up another machine

1. Copy `.env.example` to `.env` if `.env` does not exist, then set:

   ```dotenv
   APP_URL=http://booking-visit-camsur.localhost
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=booking_visit_camsur
   DB_USERNAME=root
   DB_PASSWORD=
   INERTIA_SSR_ENABLED=false
   ```

   Use your actual MySQL credentials and create the database first.

2. Run in the project directory from Laragon Terminal:

   ```shell
   composer install
   php artisan key:generate
   php artisan migrate
   php artisan storage:link
   npm install --include=optional
   npm run build
   php artisan optimize:clear
   ```

   Generate a key only for a new `.env`; preserve existing application keys.

3. Add an Apache virtual host under Laragon's `etc/apache2/sites-enabled`:

   ```apache
   <VirtualHost *:80>
       ServerName booking-visit-camsur.localhost
       DocumentRoot "D:/visit-camsur-web/booking-visit-camsur/public"
       <Directory "D:/visit-camsur-web/booking-visit-camsur/public">
           AllowOverride All
           Require all granted
       </Directory>
   </VirtualHost>
   ```

   Adjust both paths to the checkout's `public` directory and reload Apache.

## Frontend changes

Run `npm run build` after changes, or keep `npm run dev` running for live updates.
If you stop Vite and switch back to built assets, remove `public/hot` if it remains.
Laragon serves PHP directly; `php artisan serve` is unnecessary.

SSR is optional locally. The default remains enabled for existing deployments;
set `INERTIA_SSR_ENABLED=true` when running the separate Inertia SSR service.
