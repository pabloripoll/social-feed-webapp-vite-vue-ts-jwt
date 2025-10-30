<div id="top-header" style="with:100%;height:auto;text-align:right;">
    <img src="./public/dev/pr-banner-long.png">
</div>

# Social Feed - Vue 3

![Assessment Only](https://img.shields.io/badge/purpose-assessment-blue)
![In Development](https://img.shields.io/badge/status-in--development-orange)

> **⚠️ Disclaimer:**
> This repository is for **assessment purposes only**. It is **not intended for production or real-world deployment**.

> **Note:** This project is currently in active development and is **not yet fully ready for evaluation**.

## Platform Requirements

You can run this project locally on your machine, or use the [Docker Platform for Nginx & Node.js 22](https://github.com/pabloripoll/docker-platform-nginx-nodejs22) for containerized development and deployment.

- **Local Setup:** Node.js >= 22.x, npm >= 10.x recommended
- **Containerized Setup:** Compatible with [docker-platform-nginx-nodejs22](https://github.com/pabloripoll/docker-platform-nginx-nodejs22)

Refer to the linked Docker Platform repository for detailed setup and orchestration instructions.

## Related Repositories for REST API

- **Laravel 12**: [social-feed-apirest-jwt-nginx-php-postgres-laravel-12](https://github.com/pabloripoll/social-feed-apirest-jwt-nginx-php-postgres-laravel-12)
- **Symfony 7**: [...soon](./)
- **Go - Fiber**: [...soon](./)
<br>

## Features

- [Vite](https://vite.dev/)
- [Vue 3](https://vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Bootstrap 5](https://getbootstrap.com/docs/5.0/examples/)
- [Font Awesome](https://fontawesome.com/search?o=r)

Packages installed *(commands executed during project's setup - do not execute them)*
```bash
$ make apirest-ssh # access into container
/var/www $ npm create vite@latest
/var/www $ npm install vue-router@4
/var/www $ npm install axios
/var/www $ npm install pinia
/var/www $ npm install bootstrap
/var/www $ npm install @fortawesome/fontawesome-free
```
<br>

Restart the SPA Supervisord service
```bash
$ sudo supervisorctl restart dev
```

## Serving Project

- [Vite/CRA Dev Server](#serve-dev)
- [Production: Deploy as Static Files (for any true static hosting)](#serve-static)
- [Production: Build and Serve SPA with Node.js (on port 8080)](#serve-spa)
<br><br>

## <a id="serve-dev"></a>Vite/CRA Dev Server

To have the project continuously in dev mode, there is a Supervisord service at `./platform/nginx-nodejs/docker/config/supervisor/conf.d/dev.conf`
```bash
[program:dev]
command=npm run dev
directory=/var/www/
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
autorestart=true
startretries=3
```

Define the port to run dev
```bash
VITE_PORT=3000
VITE_API_URL=http://192.168.1.41:7501 # Also you can set the API service
```

`./webapp/vite.config.ts`
```ts
import { defineConfig, loadEnv } from 'vite'
import type { UserConfigExport, ConfigEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default ({ mode }: ConfigEnv): UserConfigExport => {
  // Load env file based on `mode` in the current process cwd.
  // Set the third parameter to '' to load all env vars, not just VITE_*
  const env = loadEnv(mode, process.cwd(), '')

  return defineConfig({
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    server: {
      host: true,
      port: parseInt(env.VITE_PORT ?? '') || 3000,
    },
  })
}
```
<br>

## <a id="serve-static"></a>Production: Deploy as Static Files (for any true static hosting)

Build the app
```bash
$ npm run build
```

For **Vite**, this creates a `dist/` directory containing static files (index.html, JS, CSS, assets). For **Create Vue App**, this creates a `build/` directory.

### Deploy the content of dist/ or build/ as static files

#### Nginx/Apache:
- Copy everything from `dist/` (or `build/`) to your web server’s document root.
- Make sure SPA fallback is set up (see below).

#### Netlify/Vercel/Cloudflare Pages:
- Set the publish directory to `dist/` (Vite) or `build/` (CRA) in your project settings.
- Netlify and Vercel auto-detect SPAs and handle routing for you.

#### S3/CloudFront:
- Upload all files in `dist/` or `build/` to the S3 bucket.
- Set bucket to host a static website, with index document as index.html, and error document as index.html (for SPA routing).

#### GitHub Pages:
- Push contents of `dist/` or `build/` to the branch you serve from (often gh-pages).

### SPA Routing Fallback per Platform

NGINX
```bash
location / {
  try_files $uri $uri/ /index.html;
}
```

Apache / Httpd
```bash
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

Netlify: Add a _redirects file in your build output:
```bash
/*    /index.html   200
```

S3/CloudFront:
- In "Static website hosting" settings, set Error document to index.html.


### Summary
1. Run npm run build
2. Upload/copy everything from `dist/` or `build/` to your static host’s web root.
3. Make sure SPA routing fallback is set up.
<br><br>

## <a id="serve-spa"></a>Production: Build and Serve SPA with Node.js (on port 8080)

To serve a built SPA with Node.js *(for example, using serve)*, add serve to the project
```bash
$ sudo npm install -g serve # install serve globally
$ which serve
# output
/usr/local/bin/serve
```

Build the SPA - This creates a dist (Vite) or build (CRA) folder
```bash
$ npm run build
```

To have the project continuously in dev mode, there is a Supervisord service at `./platform/nginx-nodejs/docker/config/supervisor/conf.d/dev.conf`
```bash
[program:dev]
command=/usr/local/bin/serve -s dist -l 8080 # dist or build - depends on the project's folder
directory=/var/www/
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
autorestart=true
startretries=3
```

Restart the SPA Supervisord service
```bash
$ sudo supervisorctl restart spa
```
<br>

<!-- FOOTER -->
<br>

---

<br>

- [GO TOP ⮙](#top-header)

<div style="with:100%;height:auto;text-align:right;">
    <img src="./public/dev/pr-banner-long.png">
</div>