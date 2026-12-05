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

## One-time database setup

1. Open the Supabase project dashboard and choose **SQL Editor → New query**.
2. Copy the complete contents of `supabase/setup.sql` from this repository, run it, and confirm that it finishes without errors. This script creates the player profiles, transaction history, row-level security policies, and the server-side game/points functions. It already includes the game-round SQL; do not run a different or older version over it.
3. In **Authentication → Providers → Email**, turn off email confirmation if players will register using the site's username-only form. The generated `.invalid` login addresses cannot receive confirmation emails.
4. Register the owner's account on the website, then return to **SQL Editor** and promote that exact username. Replace the placeholder before running:

```sql
update public.profiles
set role = 'admin'
where lower(username) = lower('YOUR_OWNER_USERNAME');
```

5. Add the two GitHub Actions secrets listed above. This enables deployment of the `admin-create-player` Edge Function, which is required for creating player accounts from the admin panel.

Never share the Supabase service-role key or database password. The service-role key belongs only in the Supabase Edge Function environment.

## Final live checks

After setup, sign in as the promoted administrator, create a test player, set that player's virtual points, sign in as the test player, play one round, and confirm that the balance and transaction history update. GitHub Pages success alone does not prove these Supabase checks passed.
