<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep reader-facing book covers as Vite-imported local assets so external deployments do not depend on Lovable-only asset proxy paths.
- Keep the brand logo as a Vite-imported local asset, with a separate optimized public favicon, so external deployments remain portable.

- Keep large editorial directories in typed local data modules so public pages remain fast, portable, and independent of runtime services.
- Keep editorial opportunity records and author profiles in typed local data modules so filters remain consistent across public directories.
- Business policy values (support email, price, payment link, review link) live in src/data/policies.ts so copy stays consistent across pages.
- Admin rights come only from public.user_roles via has_role(); UI checks are cosmetic, RLS enforces access.
- Scroll animations must leave content visible by default and never hide whole sections; this prevents blank pages when observers, navigation, or scripts are interrupted.
- Use a shared visible router pending screen so slow route and account checks do not leave an empty page.
- Agency packages, prices, service categories, and terms live in src/data/agency.ts and render through shared agency components so offerings stay consistent across pages.
- Public contact requests are visitor-insert-only and staff-readable in the protected admin area, keeping personal details private while preserving an owner review path.
