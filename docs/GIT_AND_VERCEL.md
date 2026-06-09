# Update GitHub and deploy to Vercel

Repository:

```text
https://github.com/ali695/CNR_SEO_AUDIT.git
```

## Publish the repository

Open PowerShell in the folder containing `package.json`, then run:

```powershell
git init
git branch -M main
git remote add origin https://github.com/ali695/CNR_SEO_AUDIT.git
git add -A
git commit -m "Release CNR SEO Audit Dashboard v1.1.0"
git push -u origin main
```

If `origin` already exists:

```powershell
git remote set-url origin https://github.com/ali695/CNR_SEO_AUDIT.git
```

Do not force-push over an existing remote history. Fetch and review remote changes before publishing updates.

## Vercel configuration

- Framework: Next.js
- Root Directory: `./`
- Node.js: 22.x
- Install Command: `npm ci`
- Build Command: `npm run build`

Environment variables:

```env
NEXT_PUBLIC_APP_NAME=CNR SEO Audit
USE_MOCK_DATA=true
APP_URL=https://your-project.vercel.app
DASHBOARD_PASSWORD=your-private-password
DASHBOARD_SECRET=your-long-random-secret
```

Do not add Screaming Frog licence information to Vercel.
