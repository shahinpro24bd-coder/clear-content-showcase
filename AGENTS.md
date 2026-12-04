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
- Site is a DUS (Dristy Unnayan Sangstha) eye-care NGO site re-skinned from an imported template: change only text and images, never layout, CSS classes or styles (user requires the design to stay 100% identical).
- Content lives in src/lib/site.ts and src/lib/service-details.ts; the template's admin editor/CMS was removed, so getSiteContent returns {} (the old CMS pointed at another company's backend).
- Contact form inserts into Lovable Cloud table public.quote_requests (anon insert only, no public read).
- Brand palette is set via --primary/--dark in public/vendor/template.css plus hard-coded rgba(26,111,209,…) in src/styles.css; change both together.
- New AGM-2020 content lives in src/components/site/AgmSections.tsx; its styles are the agm-* rules at the end of src/styles.css, using only the site palette (--dark navy, --primary blue).
- Site photos must contain no text (AI-generated text renders garbled).
- Site images live as real files in public/media and are referenced as /media/<file>; the site is also hosted on Vercel, where Lovable asset (/__l5e) URLs don't load.
