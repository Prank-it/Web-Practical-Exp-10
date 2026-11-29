# Web Practical Experiment 10

## Aim
Deploy a static website on Netlify and a dynamic website on Heroku or AWS.

## Architecture
1. **Static Deployment (Netlify / GitHub Pages):**
   - Pure HTML, CSS, JavaScript hosted directly on global CDN edge nodes.
   - Configured via `netlify.toml` with single-page redirection.
2. **Dynamic Deployment (Heroku / AWS / Render):**
   - Node.js & Express server handling dynamic API calls (`/api/status`, `/api/time`, `/api/server-info`).
   - Configured via `Procfile` for containerized hosting.

## Steps for Deployment
### A. Static Deployment on Netlify:
1. Log in to [Netlify](https://app.netlify.com).
2. Click "Add new site" -> "Import an existing project from GitHub".
3. Select `Web-Practical-Exp-10` repository.
4. Set Publish directory to `.` and deploy.

### B. Dynamic Deployment on Heroku / Render / AWS:
1. Connect repository on Heroku Dashboard or Render Web Service.
2. The platform automatically detects `Procfile` and `package.json`.
3. Set environment port and click Deploy.
