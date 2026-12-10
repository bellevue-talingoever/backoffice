/** Voorvoegsel als de site in een submap staat (bijv. GitHub Pages: /backoffice). Leeg op een eigen domein. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${basePath}${path}`;
