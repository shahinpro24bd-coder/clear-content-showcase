import { createServerFn } from "@tanstack/react-start";
import type { SiteContent } from "@/lib/cms";

// No admin editor in this project: the site always shows the bundled content in src/lib/site.ts.
export const getSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContent> => ({}));
