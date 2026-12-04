<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Animation: GSAP + ScrollTrigger through `useGsap` in `src/hooks/use-gsap.ts` (scoped context, reverted on unmount, skips motion for reduced-motion users). Why: one cleanup path and no stray triggers.
- Locomotive Scroll is loaded with a dynamic import inside an effect (`useSmoothScroll`); never import it statically. Why: it needs the browser and the page is server-rendered.
- Parallax (`data-scroll-speed`) goes on a wrapper and GSAP tweens on its child. Why: both write `transform` and would overwrite each other.
- Contact details and outbound links live in `src/lib/site.ts`; components never hard-code them. Why: nav, contact and footer must agree.
- Anything random (particles, stars) uses fixed values at render and randomness only inside effects. Why: server and browser markup must match.
