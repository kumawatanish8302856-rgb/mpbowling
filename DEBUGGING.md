# Debugging guide

## Run the site

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173`. For a production build, run `npm run build` and then `npm start` (served on port 3001 by default). Set `PORT` to change the server port.

Useful checks:

```sh
npm run lint
npm test
npm run coverage
npm run e2e
```

## Common issues

- **A route returns the not-found page:** Confirm the path is one of the registered routes and that the deployment uses the repository's `public/_redirects` SPA rules. Test direct navigation and refresh, not only in-app links.
- **The contact form says it is not configured:** Set `VITE_WEB3FORMS_KEY` in the local `.env.local` file or the deployment environment, then restart Vite or rebuild. Vite exposes only variables prefixed with `VITE_`; never put a private server secret in a `VITE_` variable.
- **A local image or font is missing:** Check the browser Network panel for the failed URL and status. Public files are served from the site root; filenames and capitalization must match exactly.
- **An error page appears:** The app-level ErrorBoundary shows a friendly fallback. In development, the underlying error is also logged in the Console. Use the stack trace to find the originating component.
- **A request hangs or fails:** Inspect Network for the request URL, status, response, and timing. Form tests mock `fetch`; do not use a test run to send a real enquiry.

## Browser tools

1. Reproduce the problem with the exact URL and steps; note the browser, viewport, and whether it happens after refresh.
2. Open DevTools (**F12** or **Ctrl+Shift+I**). Check **Console** for the first error and **Network** for failed requests; enable “Preserve log” before reproducing navigation issues.
3. In Network, filter to **Img**, **CSS**, **JS**, or **Fetch/XHR** to isolate a missing asset or failed request. Disable cache and try a throttled profile when investigating loading problems.
4. Install the React Developer Tools browser extension to inspect component props, state, and render updates.
5. Make the smallest fix, then rerun the relevant check (`npm test`, `npm run lint`, or `npm run e2e`) and `npm run build`.

## Reproduce and fix a bug

Write down the initial URL and actions, confirm the issue in the Console/Network panel, and identify the responsible component or request. Add or update a focused test that fails before the fix, apply the smallest change, and rerun that test plus lint and build. Finally, repeat the original steps in the browser, including a direct route refresh if navigation was involved.
