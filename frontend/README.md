# Frontend

The browser loads the native JavaScript modules directly from `public/assets/js/`.
No JavaScript bundler or runtime server is required.

The web server must serve `public/` as the frontend document root and rewrite
client-side paths that are not static files to `index.html`. Keep API requests
under `/api/v1` routed to the PHP backend before applying that fallback. The
exact reverse-proxy or web-server configuration remains deployment-specific.

Run `npm run test:sass` to compile the framework API test. To run the browser
tests, start a local static server from `frontend/` with
`php -S 127.0.0.1:8080 -t .` and open `http://127.0.0.1:8080/tests/index.html`;
browser module imports are not expected to work from `file://` URLs.
