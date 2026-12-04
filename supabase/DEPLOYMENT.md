# Golden Casino deployment

The website is hosted on GitHub Pages. Supabase database setup and Edge Function deployment are separate from publishing the website.

## One-time GitHub Actions secrets

In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `SUPABASE_ACCESS_TOKEN`: a Supabase personal access token.
- `SUPABASE_PROJECT_REF`: the project reference for this Supabase project.

Never put a service-role key or database password in the website code or commit them to Git.

## Deploying the admin-create-player function

After both secrets are added, every push that changes `supabase/functions/**` runs the workflow at `.github/workflows/deploy-edge-functions.yml`. You can also run it manually from **Actions → Deploy Supabase Edge Functions → Run workflow**.

A successful workflow run confirms deployment of the function source. It does not replace testing account creation while signed in as the administrator.
